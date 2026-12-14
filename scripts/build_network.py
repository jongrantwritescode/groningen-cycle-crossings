#!/usr/bin/env python3
"""Builds the citywide bike network out of the same OpenStreetMap download as build_junctions.py.

python3 scripts/build_network.py <download.json>

Writes public/bike-network.json (every street and path a bike may use, for the route planner)
and public/bike-layer.json (only the bike space: cycle paths, bike lanes and bicycle streets,
drawn in red over the main maps). Coordinates are whole numbers: 1e-5 degrees from the origin `o`.

bike-network.json: {"o": [lat, lng], "v": [lat, lng, ...] per vertex, "n": [street names],
 "e": [from, to, type, oneway, name, count, (lat, lng) * count, ...]} where type is
 0 shared road, 1 bike lane, 2 cycle path, 3 bicycle street, oneway 1 means from -> to only,
 and the count pairs are the bends between the two vertices.
bike-layer.json: {"o": [lat, lng], "l": [[lat, lng, ...], ...]}
"""
import collections, json, math, pathlib, sys

SRC = sys.argv[1]
ROOT = pathlib.Path(__file__).resolve().parent.parent
NETWORK = ROOT / "public" / "bike-network.json"
LAYER = ROOT / "public" / "bike-layer.json"
ORIGIN = (53.17, 6.49)
MY = 110540
MX = 111320 * math.cos(math.radians(53.2194))
MAX_EDGE = 60  # metres: long stretches are cut so a clicked spot always has a vertex nearby

ROADS = {"primary", "primary_link", "secondary", "secondary_link", "tertiary", "tertiary_link",
         "unclassified", "residential", "living_street", "service"}
BIKE_OK = ("yes", "designated", "permissive")


def classify(tags):
    """(type, oneway, reverse, name) for a way a bike may use, else None."""
    h = tags.get("highway")
    bicycle = tags.get("bicycle")
    if bicycle in ("no", "use_sidepath", "private", "dismount") or tags.get("motorroad") == "yes":
        return None
    if tags.get("access") in ("private", "no") and bicycle not in BIKE_OK:
        return None
    if tags.get("service") in ("parking_aisle", "driveway") or tags.get("indoor") == "yes":
        return None
    if tags.get("tunnel") == "building_passage" or tags.get("area") == "yes":
        return None
    name = tags.get("name", "")
    oneway = tags.get("oneway")
    if h == "cycleway" or (h == "path" and bicycle in BIKE_OK):
        ow = tags.get("oneway:bicycle", oneway)
        return (2, ow in ("yes", "1", "-1"), ow == "-1", name)
    if h in ROADS or (h in ("pedestrian", "footway", "busway") and bicycle in BIKE_OK):
        if tags.get("junction") == "roundabout":
            oneway = oneway or "yes"
        one = oneway in ("yes", "1", "true", "-1", "reverse")
        if tags.get("oneway:bicycle") == "no" or str(tags.get("cycleway", "")).startswith("opposite"):
            one = False
        sides = {tags.get(k) for k in ("cycleway", "cycleway:both", "cycleway:left", "cycleway:right")}
        if tags.get("cyclestreet") == "yes" or tags.get("bicycle_road") == "yes":
            kind = 3
        elif "track" in sides:
            kind = 2
        elif "lane" in sides:
            kind = 1
        else:
            kind = 0
        return (kind, one, oneway in ("-1", "reverse"), name)
    return None


def metres(a, b):
    return math.hypot((a[0] - b[0]) * MY, (a[1] - b[1]) * MX)


def whole(p):
    return (round((p[0] - ORIGIN[0]) * 1e5), round((p[1] - ORIGIN[1]) * 1e5))


ways = []
uses = collections.Counter()
for e in json.load(open(SRC))["elements"]:
    if e["type"] != "way":
        continue
    c = classify(e.get("tags", {}))
    if not c:
        continue
    ids = e["nodes"]
    pts = [(g["lat"], g["lon"]) for g in e["geometry"]]
    if c[2]:
        ids, pts = ids[::-1], pts[::-1]
    ways.append((c, ids, pts))
    for i, nid in enumerate(ids):
        uses[nid] += 2 if i in (0, len(ids) - 1) else 1

vertex = {}
coords, names, name_index, edges, layer = [], [""], {"": 0}, [], []


def vid(nid, p):
    if nid not in vertex:
        vertex[nid] = len(coords) // 2
        coords.extend(whole(p))
    return vertex[nid]


for (kind, one, _, name), ids, pts in ways:
    if name not in name_index:
        name_index[name] = len(names)
        names.append(name)
    start, run, mids = 0, 0.0, []
    for i in range(1, len(ids)):
        run += metres(pts[i - 1], pts[i])
        last = i == len(ids) - 1
        if last or uses[ids[i]] > 1 or run >= MAX_EDGE:
            a, b = vid(ids[start], pts[start]), vid(ids[i], pts[i])
            if a != b:
                edges.extend([a, b, kind, 1 if one else 0, name_index[name], len(mids) // 2, *mids])
            start, run, mids = i, 0.0, []
        else:
            mids.extend(whole(pts[i]))
    if kind:
        layer.append([v for p in pts for v in whole(p)])

NETWORK.write_text(json.dumps({"o": ORIGIN, "v": coords, "n": names, "e": edges},
                              separators=(",", ":"), ensure_ascii=False))
LAYER.write_text(json.dumps({"o": ORIGIN, "l": layer}, separators=(",", ":")))
print(len(coords) // 2, "vertices,", len(ways), "ways,", len(layer), "bike-space lines")
print(NETWORK.stat().st_size // 1024, "KB network,", LAYER.stat().st_size // 1024, "KB layer")
