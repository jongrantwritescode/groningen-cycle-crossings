#!/usr/bin/env python3
"""Builds the junction data the site draws from, out of OpenStreetMap (ODbL).

1. Download (see QUERY below) from an Overpass server into a JSON file.
2. python3 scripts/build_junctions.py <that file>

Writes public/junctions/<id>.json (one real-layout drawing per junction, in metres
around its centre), src/lib/junction-index.json (the dots on the map) and
public/junctions-minor.json (smaller junctions: drawn, reachable by clicking the map, no dot).

QUERY:
[out:json][timeout:180][bbox:53.170,6.490,53.265,6.640];
(way[highway~"^(motorway|motorway_link|trunk|trunk_link|primary|primary_link|secondary|secondary_link|tertiary|tertiary_link|unclassified|residential|living_street|service|busway|cycleway|footway|pedestrian|path)$"];
 node[highway~"^(traffic_signals|give_way|stop|crossing)$"];
 node[cycleway=asl];);
out body geom qt;
"""
import json, math, re, sys, collections, pathlib, shutil

SRC = sys.argv[1]
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "junctions"
INDEX = ROOT / "src" / "lib" / "junction-index.json"
MINOR = ROOT / "public" / "junctions-minor.json"  # [id, name, kind, lat, lng] rows, loaded on demand
INNER = (53.176, 6.502, 53.259, 6.628)  # junction centres must sit inside the download
LAT0 = 53.2194
MX = 111320 * math.cos(math.radians(LAT0))
MY = 110540

FAST = {"motorway", "motorway_link", "trunk", "trunk_link"}
MAIN = FAST | {"primary", "primary_link", "secondary", "secondary_link", "tertiary", "tertiary_link"}
LOCAL = {"unclassified", "residential", "living_street", "service"}


def num(v, lo, hi):
    try:
        f = float(str(v).replace(",", ".").split()[0])
        return f if lo <= f <= hi else None
    except (ValueError, IndexError):
        return None


def classify(tags):
    """Returns the drawing attributes of a way, or None to leave it out."""
    h = tags["highway"]
    if tags.get("access") == "private" or tags.get("service") in ("parking_aisle", "driveway"):
        return None
    if tags.get("tunnel") in ("yes", "building_passage") or tags.get("indoor") == "yes":
        return None
    a = {"k": "road", "c": "local", "n": tags.get("name", ""), "o": 0, "w": 0.0,
         "bl": 0, "br": 0, "fs": 0, "ct": 0, "rb": 0, "rev": False}
    oneway = tags.get("oneway")
    if h in MAIN or h in LOCAL or h == "busway":
        a["c"] = "main" if h in MAIN else "local"
        a["fast"] = h in FAST
        a["svc"] = h == "service"
        if h == "busway" or (h == "service" and (tags.get("bus") == "designated" or tags.get("psv") == "designated")):
            a["k"] = "bus"
        if tags.get("junction") == "roundabout":
            a["rb"] = 1
            oneway = oneway or "yes"
        if oneway in ("yes", "1", "true"):
            a["o"] = 1
        elif oneway in ("-1", "reverse"):
            a["o"] = 1
            a["rev"] = True
        lanes = num(tags.get("lanes"), 1, 8)
        width = num(tags.get("width"), 2.5, 25)
        if width is None:
            if lanes:
                width = lanes * 3.1 + 0.4
            elif a["o"]:
                width = 3.6
            else:
                width = 6.4 if a["c"] == "main" else (4.2 if h == "service" else 5.2)
        a["w"] = round(width, 1)
        both = tags.get("cycleway:both", tags.get("cycleway"))
        left = tags.get("cycleway:left", both)
        right = tags.get("cycleway:right", both)
        a["bl"] = 1 if left == "lane" else 0
        a["br"] = 1 if right == "lane" else 0
        if a["rev"]:
            a["bl"], a["br"] = a["br"], a["bl"]
        if tags.get("cyclestreet") == "yes" or tags.get("bicycle_road") == "yes":
            a["fs"] = 1
        if a["o"] and (tags.get("oneway:bicycle") == "no" or str(tags.get("cycleway", "")).startswith("opposite")):
            a["ct"] = 1
        return a
    bike_path = h == "cycleway" or (h == "path" and tags.get("bicycle") == "designated")
    if bike_path:
        a["k"] = "cycle"
        ow = tags.get("oneway:bicycle", oneway)
        if ow in ("yes", "1"):
            a["o"] = 1
        elif ow == "-1":
            a["o"] = 1
            a["rev"] = True
        a["w"] = num(tags.get("width"), 1.2, 6) or (2.2 if a["o"] else 3.2)
        return a
    # footways, pedestrian areas, other paths
    a["k"] = "foot"
    a["w"] = 5.0 if h == "pedestrian" else 1.8
    if tags.get("area") == "yes":
        return None
    if tags.get("footway") == "crossing" or tags.get("path") == "crossing":
        marks = tags.get("crossing:markings")
        if tags.get("crossing") in ("zebra", "marked") and marks != "no" or marks in ("zebra", "yes"):
            a["k"] = "zebra"
            a["w"] = 3.2
    return a


def xy(lat, lon, c):
    return ((lon - c[1]) * MX, -(lat - c[0]) * MY)


def dist_m(a, b):
    return math.hypot((a[1] - b[1]) * MX, (a[0] - b[0]) * MY)


data = json.load(open(SRC))["elements"]
ways, point_nodes = [], []
for e in data:
    if e["type"] == "way":
        attrs = classify(e.get("tags", {}))
        if not attrs:
            continue
        ids = e["nodes"]
        pts = [(g["lat"], g["lon"]) for g in e["geometry"]]
        if attrs.pop("rev"):
            ids, pts = ids[::-1], pts[::-1]
        ways.append({"a": attrs, "ids": ids, "pts": pts})
    elif e["type"] == "node":
        point_nodes.append(e)

# --- find junctions between through roads, and roundabouts --------------------------
arms = collections.defaultdict(lambda: {"main": 0, "slow": 0, "all": 0, "fs": 0, "names": collections.Counter()})
node_pos = {}
rb_nodes = set()
for w in ways:
    a = w["a"]
    if a["k"] != "road" or a.get("svc"):
        continue
    last = len(w["ids"]) - 1
    for i, nid in enumerate(w["ids"]):
        node_pos[nid] = w["pts"][i]
        n = 1 if i in (0, last) else 2
        arms[nid]["all"] += n
        arms[nid]["fs"] += n if a["fs"] else 0
        if a["c"] == "main":
            arms[nid]["main"] += n
            if not a.get("fast"):
                arms[nid]["slow"] += n
        if a["n"]:
            arms[nid]["names"][(a["c"] != "main", a["n"])] += n
        if a["rb"]:
            rb_nodes.add(nid)

# also every junction along a bicycle street (fietsstraat), main road or not
cands = [nid for nid, v in arms.items()
         if (v["main"] >= 3 and v["slow"] >= 1) or nid in rb_nodes or (v["fs"] >= 1 and v["all"] >= 3)]
# every other meeting of three or more street arms: drawn too, but without a dot on the map
cand_set = set(cands)
minor_cands = [nid for nid, v in arms.items() if v["all"] >= 3 and nid not in cand_set]


def cluster(nodes, reach):
    """Groups junction nodes that lie within `reach` metres of each other."""
    parent = {n: n for n in nodes}

    def find(n):
        while parent[n] != n:
            parent[n] = parent[parent[n]]
            n = parent[n]
        return n

    cell = reach + 7.0
    grid = collections.defaultdict(list)
    for n in nodes:
        p = node_pos[n]
        grid[(int(p[0] * MY // cell), int(p[1] * MX // cell))].append(n)
    for (gx, gy), members in grid.items():
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                for m in grid.get((gx + dx, gy + dy), ()):
                    for n in members:
                        if n < m and dist_m(node_pos[n], node_pos[m]) <= reach:
                            parent[find(n)] = find(m)
    out = collections.defaultdict(list)
    for n in nodes:
        out[find(n)].append(n)
    return list(out.values())


# dotted junctions first, so their ids never depend on the smaller ones
groups = [(m, False) for m in cluster(cands, 38)] + [(m, True) for m in cluster(minor_cands, 22)]


# which way does a marking node sit on? (for the direction of shark teeth)
on_way = {}
for wi, w in enumerate(ways):
    if w["a"]["k"] in ("road", "bus", "cycle"):
        for i, nid in enumerate(w["ids"]):
            on_way.setdefault(nid, (wi, i))


def slug(s):
    s = s.lower().replace("&", "and")
    for a, b in (("é", "e"), ("ë", "e"), ("ï", "i"), ("ö", "o"), ("ü", "u"), ("á", "a")):
        s = s.replace(a, b)
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def clip(pts, R):
    """Pieces of a polyline (in metres) that come near the drawing."""
    out, cur = [], []
    inside = [abs(p[0]) <= R and abs(p[1]) <= R for p in pts]
    for i, p in enumerate(pts):
        near = inside[i] or (i > 0 and inside[i - 1]) or (i + 1 < len(pts) and inside[i + 1])
        if near:
            cur.append(p)
        elif cur:
            out.append(cur)
            cur = []
    if cur:
        out.append(cur)
    return [c for c in out if len(c) >= 2]


def merge(pieces):
    """Joins neighbouring pieces that look the same, so arrows and labels run through."""
    changed = True
    while changed:
        changed = False
        ends = collections.defaultdict(list)
        for i, (key, pts) in enumerate(pieces):
            ends[(key, pts[0])].append((i, 0))
            ends[(key, pts[-1])].append((i, 1))
        for (key, _), lst in ends.items():
            if len(lst) != 2 or lst[0][0] == lst[1][0]:
                continue
            (i, ei), (j, ej) = lst
            a, b = pieces[i][1], pieces[j][1]
            oneway = key[3]
            if ei == 1 and ej == 0:
                new = a + b[1:]
            elif ei == 0 and ej == 1:
                new = b + a[1:]
            elif oneway:
                continue
            elif ei == 1 and ej == 1:
                new = a + b[::-1][1:]
            else:
                new = a[::-1] + b[1:]
            pieces[i] = (key, new)
            del pieces[j]
            changed = True
            break
    return pieces


if OUT.exists():
    shutil.rmtree(OUT)
OUT.mkdir(parents=True)
index, minor_index, used, centres = [], [], set(), []
for members, minor in groups:
    pts = [node_pos[n] for n in members]
    c = ((min(p[0] for p in pts) + max(p[0] for p in pts)) / 2, (min(p[1] for p in pts) + max(p[1] for p in pts)) / 2)
    if not (INNER[0] <= c[0] <= INNER[2] and INNER[1] <= c[1] <= INNER[3]):
        continue
    extent = max(dist_m(c, p) for p in pts)
    if extent > 110:
        continue
    if minor and any(abs(c[0] - m[0]) < 0.0006 and dist_m(c, m) < 45 for m in centres):
        continue  # already inside the drawing of a dotted junction
    r = min(95.0, max(46.0, extent + 36))
    is_rb = any(n in rb_nodes for n in members)
    if is_rb and len([n for n in members if n in rb_nodes]) < 4:
        continue
    names = collections.Counter()
    for n in members:
        names.update(arms[n]["names"])
    ordered = [n for (_, n), _ in sorted(names.items(), key=lambda t: (t[0][0], -t[1]))]
    if not ordered or (len(ordered) < 2 and not is_rb):
        continue  # a road splitting into two carriageways, not a junction
    name = " & ".join(ordered[:2])
    jid = slug(name) or "junction"
    k = 2
    while jid in used:
        jid = f"{slug(name)}-{k}"
        k += 1
    used.add(jid)

    R = r * 1.08
    pieces = []
    for w in ways:
        local = [xy(p[0], p[1], c) for p in w["pts"]]
        if not any(abs(p[0]) <= R and abs(p[1]) <= R for p in local):
            continue
        a = w["a"]
        key = (a["k"], a["c"], a["n"], a["o"], a["w"], a["bl"], a["br"], a["fs"], a["ct"], a["rb"])
        for part in clip(local, R):
            pieces.append((key, [(round(p[0], 1), round(p[1], 1)) for p in part]))
    out_ways = []
    for key, p in merge(pieces):
        d = dict(zip(("k", "c", "n", "o", "w", "bl", "br", "fs", "ct", "rb"), key))
        d = {kk: v for kk, v in d.items() if v not in (0, "")}
        d["p"] = [v for pt in p for v in pt]
        out_ways.append(d)

    marks = []
    for e in point_nodes:
        p = xy(e["lat"], e["lon"], c)
        if abs(p[0]) > r or abs(p[1]) > r:
            continue
        t = e["tags"]
        h = t.get("highway")
        box = t.get("cycleway") == "asl"  # advanced stop line: a bike box in front of the cars
        if h == "traffic_signals":
            marks.append({"t": "signal", "x": round(p[0], 1), "y": round(p[1], 1)})
        elif (h in ("give_way", "stop") or box) and e["id"] in on_way:
            wi, i = on_way[e["id"]]
            w = ways[wi]
            n = len(w["pts"])
            direction = t.get("direction")
            if direction not in ("forward", "backward"):
                ahead = sum(dist_m(w["pts"][j], w["pts"][j + 1]) for j in range(i, n - 1))
                behind = sum(dist_m(w["pts"][j], w["pts"][j + 1]) for j in range(0, i))
                direction = "forward" if ahead <= behind or w["a"]["o"] else "backward"
            j0, j1 = (max(i - 1, 0), min(i + 1, n - 1))
            a0, a1 = xy(*w["pts"][j0], c), xy(*w["pts"][j1], c)
            ang = math.degrees(math.atan2(a1[1] - a0[1], a1[0] - a0[0]))
            if direction == "backward":
                ang += 180
            if box and w["a"]["k"] == "cycle":
                continue
            marks.append({"t": "box" if box else "teeth" if h == "give_way" else "stop", "x": round(p[0], 1), "y": round(p[1], 1),
                          "a": round(ang % 360), "w": w["a"]["w"], "h": 0 if w["a"]["o"] else 1,
                          "on": "cycle" if w["a"]["k"] == "cycle" else "road"})
        elif h == "crossing" and (t.get("crossing") == "zebra" or t.get("crossing:markings") == "zebra") and e["id"] in on_way:
            wi, i = on_way[e["id"]]
            w = ways[wi]
            if w["a"]["k"] == "cycle":
                continue
            n = len(w["pts"])
            a0, a1 = xy(*w["pts"][max(i - 1, 0)], c), xy(*w["pts"][min(i + 1, n - 1)], c)
            ang = math.degrees(math.atan2(a1[1] - a0[1], a1[0] - a0[0]))
            marks.append({"t": "zebra", "x": round(p[0], 1), "y": round(p[1], 1), "a": round(ang % 360), "w": w["a"]["w"]})

    near = lambda m, d: math.hypot(m["x"], m["y"]) <= d
    core = extent + 28
    if is_rb:
        kind = "roundabout"
    elif any(m["t"] == "signal" and near(m, core) for m in marks):
        kind = "signals"
    elif any(m["t"] in ("teeth", "stop") and near(m, core) for m in marks):
        kind = "priority"
    else:
        kind = "plain"
    has = lambda f: any(f(w) for w in out_ways)
    feats = [f for f, ok in (
        ("cycle", has(lambda w: w["k"] == "cycle")), ("lane", has(lambda w: w.get("bl") or w.get("br"))),
        ("fs", has(lambda w: w.get("fs"))), ("bus", has(lambda w: w["k"] == "bus")),
        ("zebra", has(lambda w: w["k"] == "zebra") or any(m["t"] == "zebra" for m in marks)),
        ("teeth", any(m["t"] == "teeth" for m in marks)),
        ("box", any(m["t"] == "box" for m in marks)), ("contra", has(lambda w: w.get("ct")))) if ok]
    (OUT / f"{jid}.json").write_text(json.dumps(
        {"id": jid, "name": name, "kind": kind, "r": round(r, 1), "ways": out_ways, "marks": marks}, separators=(",", ":"), ensure_ascii=False))
    if minor:
        minor_index.append([jid, name, kind, round(c[0], 6), round(c[1], 6)])
    else:
        centres.append(c)
        index.append({"id": jid, "name": name, "kind": kind, "lat": round(c[0], 6), "lng": round(c[1], 6), "f": feats})

index.sort(key=lambda j: j["name"])
INDEX.write_text(json.dumps(index, ensure_ascii=False, indent=0))
MINOR.write_text(json.dumps(minor_index, ensure_ascii=False, separators=(",", ":")))
print(len(minor_index), "smaller junctions without a dot")
print(len(index), "junctions", collections.Counter(j["kind"] for j in index))
print("features", collections.Counter(f for j in index for f in j["f"]))
