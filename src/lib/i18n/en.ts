import { lessonGalleries, mainGallery } from "@/lib/junctions";
import { lessons } from "@/lib/lessons";
import { resources } from "@/lib/resources";
import { kinds, partOrder, parts } from "@/lib/rules";

export type { Messages } from "./types/Messages";

/**
 * The English text of the site. Rule, step, gallery and resource copy comes from the files that
 * own it (rules.ts, lessons.ts, junctions.ts, resources.ts); only the interface text lives here.
 * Every other language file has exactly this shape: `{name}` marks a value filled in at run time.
 */
export const ui = {
  // header, footer and site-wide bits
  siteTagline: "Bike-wise in Groningen",
  homeLabel: "Fietswijs home",
  viewsLabel: "Views",
  tabLearn: "Learn",
  tabLearnMore: " the basics",
  tabExplore: "Explore",
  tabExploreMore: " the full map",
  tabPlan: "Planning",
  tabResources: "Resources",
  languageLabel: "Language",
  disclaimerTitle: "Disclaimer.",
  disclaimer:
    'Fietswijs is a learning aid, not an official source and not legal advice. The drawings are made from volunteer-mapped street data and can be incomplete or out of date; the cars and the "You" bike are examples, not live traffic. On the street, always follow the actual signs, lights and road markings and the Dutch traffic rules, and ride at your own risk.',
  /** shown under the disclaimer in translated pages only; empty in English */
  translationNote: "",
  bikeSpaceKey: "Red lines = cycle paths, bike lanes and bicycle streets",
  notFoundTitle: "Page not found",
  notFoundText: "The page you're looking for doesn't exist or has been moved.",
  goHome: "Go home",
  errorTitle: "This page didn't load",
  errorText: "Something went wrong on our end. You can try refreshing or head back home.",
  tryAgain: "Try again",

  // the map of Groningen
  mapLabel: "Map of Groningen",
  mapLoading: "Loading the map of Groningen…",
  mapFailed:
    "The map couldn't load right now. You can still open everything from the list beside it.",

  // home: learn and explore
  stepsCounter: "{done} of {total} steps",
  exploredCounter: "{count} explored",
  progressSaveFailed:
    "This browser couldn't save your progress. It will last only until you leave this page.",
  stepPinTitle: "Step {number}: {title}",
  backToSixJunctions: "Back to the six junctions",
  backToNamed: "Back to {name}",
  backToTheJunction: "the junction",
  backToMap: "Back to the map",
  backToSteps: "Back to the steps",
  exploreTitle: "Now explore the real thing.",
  exploreIntro:
    "Every dot on the map is a real junction in Groningen — and you can click any other crossing of streets too. Click one to see how it is laid out, which way traffic flows, and what each lane and marking means.",
  dotsTitle: "What the dots mean",
  dotsHintBefore: "Pick a kind to show only those dots. The",
  dotsHintAfter: "opens the worked example for it.",
  exampleLabel: "Example: {kind}",
  seeWorkedExample: "See the worked example",
  exploredKey: "Green = you have explored it",
  showAllKinds: "Show all kinds",
  openByName: "Open a junction by name",
  chooseJunction: "Choose a junction…",
  learnTitle: "Learn Dutch bike rules in six steps.",
  learnIntro:
    "Work through the six numbered junctions on the map of Groningen. Each one opens a drawing — point at (or tap) the markings and signs to find out what they mean.",
  done: "done",
  seeMoreHarder: "See more: six harder junctions",
  allDoneTitle: "All six steps done!",
  allDoneText:
    "Ready for the real thing? See how {count} junctions across Groningen are actually laid out.",
  continueToMap: "Continue to the full map",
  skipSteps: "Skip the steps",

  // pop-ups
  comingSoonTitle: "Coming soon",
  comingSoonText:
    "We haven't drawn this spot yet. Try clicking exactly where two streets cross, or pick one of the dots on the map.",
  stepEyebrow: "Step {step} of {total} · {dutch}",
  explainerLooks: "What it looks like",
  explainerPurpose: "What it's for",
  explainerTip: "How to remember it",
  readMore: "Read more",
  wikipediaEnglish: "Wikipedia, in English",
  wikipediaDutch: "Wikipedia, in Dutch",
  sketchLabel: "Example sketch, not a real place",
  realJunction: "See the real junction",
  backToSketch: "Back to the sketch",
  seeMoreExamples: "See more: six real examples",
  nextStep: "Next: step {step}",
  finishSteps: "Finish the six steps",
  pictureFailed: "Picture couldn't be loaded",
  drawingThumb: "Drawing…",
  legendYou: "You",
  legendBikes: "Bikes",
  legendCars: "Cars",
  legendBikeSpace: "Bike space",
  legendRoad: "Road",
  legendFootpath: "Footpath",
  switchesSaveFailed:
    "This browser couldn't save your switch choices for other pop-ups or your next visit.",
  visitSaveFailed: "This browser couldn't save this explored junction for your next visit.",
  overlayVisibility: "Overlay visibility",
  annotations: "Annotations",
  traffic: "Traffic",
  drawingLoading: "Drawing the junction…",
  drawingFailed: "This drawing couldn't be loaded.",
  remember: "Remember",
  markings: "Markings",
  priority: "Priority",
  markingsHint: "Point at or tap a lane, marking or letter in the drawing — or pick one below.",
  whoGoesFirst: "Who goes first",
  numbersStep: "The numbers in the drawing show where each one is.",
  numbersTeeth: "The numbers in the drawing show this at each row of shark teeth.",
  drawingCredit:
    "North is up. Moving dashes show the direction of traffic; the yellow bike is you, and the cars are examples, not live traffic. Drawn from the real street layout; markings that aren't recorded in the map data don't appear. ©",
  osmContributors: "OpenStreetMap contributors",
  drawingOf: "Drawing of {name}",
  sceneYou: "You",
  viewChoice: "Drawing, map or street view",
  viewDrawing: "Drawing",
  viewMap: "Map",
  viewStreet: "Street view",
  streetLoading: "Loading street view…",
  streetNone: "Google has no street view photos of this spot.",
  streetFailed: "Street view couldn't load right now.",
  streetViewOf: "Street view of {name}",
  openInGoogleMaps: "Open this spot in Google Maps",
  openInOpenStreetMap: "Open this spot in OpenStreetMap",
  aerialPhoto: "Aerial photo",
  mapOrAerialPhoto: "Map or aerial photo",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  bikeData: "Bike data",
  mapOf: "Map of {name}",
  smallMapLoading: "Loading the map…",
  smallMapFailed: "The map couldn't load right now.",

  // planning
  nearJunction: "Near {name}",
  spotOnMap: "A spot on the map",
  sharedWithCars: "Shared with cars",
  chipSignals: "traffic lights",
  chipRoundabout: "roundabout",
  chipPriority: "shark teeth",
  bikeBox: "bike box",
  storeFailed:
    "This browser wouldn't store the route. Check that your browser settings let this site save data (cookies and site data).",
  savedOnDevice: "Saved on this device.",
  routeDeleted: "Route deleted.",
  startPin: "Start: {name}",
  endPin: "End: {name}",
  savedCounter: "{count} saved",
  planTitle: "Plan a ride, see what you'll meet.",
  planIntro:
    "Choose where you start (A) and where you're going (B) — from the lists, or by clicking the map, or search for an address: the first map click sets A, the next sets B. The route prefers cycle paths and bicycle streets, and lists the bike rules you'll need along the way.",
  entryOptions: "Route entry options",
  chooseJunctions: "Choose junctions",
  enterAddresses: "Enter addresses",
  fromAddress: "From (A) address",
  toAddress: "To (B) address",
  addressesFrom: "Groningen addresses from",
  addressesHelp:
    ". Choose a result, then repeat for the other end. Routes join the nearest bike-accessible street.",
  from: "From (A)",
  to: "To (B)",
  swap: "Swap",
  clear: "Clear",
  routeDots: "Route junction dots",
  routeDotsText: "Dots = junctions along your route. Click one to see its drawing.",
  networkFailed: "The street data for planning couldn't be loaded.",
  workingOut: "Working out your route…",
  noRoute:
    "We couldn't find a way to cycle between these two spots. Try a spot closer to a street.",
  yourRoute: "Your route",
  routeSummary: "about {minutes} min at an easy pace · {share}% on bike space",
  chipWithBox: "with a bike box",
  alongRoute: "Along your route",
  alongHint: "From A to B. Pick a junction to open its drawing.",
  smallerOne:
    "You also pass 1 smaller junction with no lights or shark teeth recorded: look for signs, and without any, traffic from the right goes first. ",
  smallerMany:
    "You also pass {count} smaller junctions with no lights or shark teeth recorded: look for signs, and without any, traffic from the right goes first. ",
  shortLeftOut: "Parts of the route shorter than {length} aren't listed.",
  knowOnRide: "What to know on this ride",
  saveThisRoute: "Save this route",
  saveRoute: "Save route",
  browserOnly: "Routes are kept in this browser only, for now.",
  savedRoutes: "Saved routes",
  nothingSaved: "Nothing saved yet. Plan a route and save it to find it here next time.",
  deleteRoute: "Delete {name}",
  backToRoute: "Back to the route",
  addressPlaceholder: "Street and house number in Groningen",
  searching: "Searching…",
  findStart: "Find start address",
  findDestination: "Find destination address",
  noAddresses: "No addresses found in Groningen. Try the street name and house number.",
  addressFailed:
    "Address search couldn't load. Try again, or choose a junction or a spot on the map.",
  searchingAddresses: "Searching Groningen addresses…",
  currentLocation: "Chosen spot: {name}",
  chooseResult: "Choose a search result to set this location.",
  addressResults: "{label} address results",

  // resources
  resourcesTitle: "Resources",
  resourcesIntro:
    "More reading about Dutch traffic rules, made by other people. Each link opens their own website in a new tab.",
  opensNewTab: "(opens in a new tab)",
  servedBy: " · served by the {host} website",
  noticeTitle: "Third-party materials and no affiliation",
  noticeSummary:
    "Independent project, not affiliated with IWCN, Verkeerswijzer Groningen or the University of Twente. Linked materials belong to their owners.",
  noticeMore: "Read the full notice",
  notice1:
    "Fietswijs is an independent learning project. It is not affiliated with, endorsed by, sponsored by or otherwise connected to the University of Twente, Verkeerswijzer Groningen, International Welcome Center North (IWCN), or any other organisation or person whose material is listed or linked on this page, and none of them has reviewed or approved Fietswijs.",
  notice2:
    "All linked material, including its text, illustrations, names and logos, is the property of its respective owners and may be protected by copyright, trademark and other intellectual property rights. Fietswijs does not host, copy or change this material; it only links to where it is published. Names of organisations and titles of works are used only to identify the source of each item. No licence or other right to use any of it is granted or implied.",
  notice3:
    "Links are provided for information only. A link does not mean that Fietswijs endorses the linked organisation, its views or its services. Fietswijs does not control, and accepts no responsibility or liability for, the content, accuracy, completeness, availability or security of any linked material or website, or for any loss or damage arising from its use. The terms of use and privacy policy of the linked website apply when you visit it.",
  /** a closing line of the notice in translated pages only; empty in English */
  noticeTranslation: "",
};

/** One entry of a record, typed as a pair so that Object.fromEntries keeps the value's type. */
function entry<V>(key: string, value: V): [string, V] {
  return [key, value];
}

function hasEveryKey<K extends string, V>(
  record: Record<string, V>,
  keys: readonly K[],
): record is Record<K, V> {
  return keys.every((key) => key in record);
}

/** A record with one value for each of `keys`, typed by those keys. */
function recordOver<K extends string, V>(keys: readonly K[], value: (key: K) => V): Record<K, V> {
  const record = Object.fromEntries(keys.map((key) => entry(key, value(key))));
  if (!hasEveryKey(record, keys)) throw new Error("A record built from its keys lost one of them");
  return record;
}

export const en = {
  ui,
  parts: recordOver(partOrder, (id) => ({
    label: parts[id].label,
    description: parts[id].description,
  })),
  kinds: {
    roundabout: { ...kinds.roundabout },
    signals: { ...kinds.signals },
    priority: { ...kinds.priority },
    plain: { ...kinds.plain },
  },
  lessons: Object.fromEntries(
    lessons.map((l) =>
      entry(l.id, {
        title: l.title,
        intro: l.intro,
        order: l.order,
        takeaway: l.takeaway,
        looks: l.looks,
        purpose: l.purpose,
        tip: l.tip,
        sketchAlt: l.sketchAlt,
      }),
    ),
  ),
  galleries: Object.fromEntries(
    [mainGallery, ...Object.values(lessonGalleries)].map((g) =>
      entry(g.id, {
        title: g.title,
        description: g.description,
        levels: g.items.flatMap((i) => i.level ?? []),
      }),
    ),
  ),
  resources: Object.fromEntries(
    resources.map((r) =>
      entry(r.id, {
        title: r.title,
        description: r.description,
        format: r.format,
        action: r.action,
      }),
    ),
  ),
};
