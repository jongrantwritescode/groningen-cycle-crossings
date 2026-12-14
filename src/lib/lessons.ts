import type { Lesson } from "./types/Lesson";
import type { LessonLink } from "./types/LessonLink";

export type { Lesson } from "./types/Lesson";
export type { LessonLink } from "./types/LessonLink";

/** lessons - The six guided steps, each a rule taught on one real Groningen junction. */

/** The languages that a "Read more" article can be written in. */
export const LINK_LANGUAGE = {
  english: "en",
  dutch: "nl",
} as const satisfies Record<string, LessonLink["language"]>;

export const lessons: Lesson[] = [
  {
    id: "sharkteeth",
    junction: {
      id: "pop-dijkemaweg-and-akeleiweg",
      name: "Pop Dijkemaweg & Akeleiweg",
      kind: "priority",
      lat: 53.229458,
      lng: 6.592631,
    },
    title: "Shark teeth & give way",
    dutch: "Haaientanden",
    intro:
      "A side street joins a busier road here. The white triangles on the ground tell whoever comes out of the side street — you included — to wait.",
    order: [
      "Cars and cyclists already on the main road.",
      "Anyone coming out of the side street: they wait behind the shark teeth until it is clear.",
    ],
    /* eslint-disable no-magic-numbers -- each pair places a priority number, in metres from the junction centre; a name per number would say nothing */
    spots: [
      [
        [10, 15],
        [-22, -27],
      ],
      [[18, -16]],
    ],
    /* eslint-enable no-magic-numbers */
    takeaway: "Teeth pointing at you = you wait for everyone on the road you are joining.",
    looks:
      "A row of white triangles painted across the road, just before it joins another one. Their points face the traffic that has to wait. A sign with an upside-down red triangle often stands beside them.",
    purpose:
      "They tell you to give way. Let everyone on the road that you're joining go first, bikes and cars alike, and ride on only when it's clear.",
    tip: "Think of a shark's open mouth: you don't ride into it. If the points face you, you wait.",
    sketchAlt:
      "A sketch of a side street that joins a main road. A row of white triangles across the side street points at a yellow bike, which waits while a car passes on the main road.",
    links: [
      {
        title: "Haaientanden (verkeer)",
        url: "https://nl.wikipedia.org/wiki/Haaientanden_(verkeer)",
        language: LINK_LANGUAGE.dutch,
      },
      {
        title: "Yield sign",
        url: "https://en.wikipedia.org/wiki/Yield_sign",
        language: LINK_LANGUAGE.english,
      },
    ],
  },
  {
    id: "roundabout",
    junction: {
      id: "hoendiep-and-johan-van-zwedenlaan",
      name: "Hoendiep & Johan van Zwedenlaan",
      kind: "roundabout",
      lat: 53.216355,
      lng: 6.512922,
    },
    title: "Roundabout with a bike ring",
    dutch: "Rotonde",
    intro:
      "Cyclists get their own red ring around the roundabout. In town, cars usually have to wait for you — but always check the markings.",
    order: [
      "Cyclists on the red ring.",
      "Cars already on the roundabout; they wait for the ring when they leave.",
      "Cars waiting to enter.",
    ],
    /* eslint-disable no-magic-numbers -- each pair places a priority number, in metres from the junction centre; a name per number would say nothing */
    spots: [[[-17, 15]], [[10, -9]], [[4, 33]]],
    /* eslint-enable no-magic-numbers */
    takeaway: "Ride anticlockwise, check the teeth, and stick your arm out when you leave.",
    looks:
      "A round island with traffic going around it. In Groningen a red cycle path often runs in a ring around the outside, with shark teeth where the roads cross it.",
    purpose:
      "Everyone goes around anticlockwise, so nobody comes straight towards anyone else. In town, cars that cross the red cycle path usually face shark teeth and wait for you. Outside town, bikes on the red cycle path often wait for the cars instead, so always check which way the teeth point.",
    tip: "Go round the island the opposite way to a clock's hands, and let the teeth tell you who waits.",
    sketchAlt:
      "A sketch of a roundabout with a red cycle path around it. Shark teeth on each road face the cars, and a yellow bike rides around on the red cycle path.",
    links: [
      {
        title: "Roundabout",
        url: "https://en.wikipedia.org/wiki/Roundabout#Dutch-style_roundabouts_for_bicycles_and_pedestrians",
        language: LINK_LANGUAGE.english,
      },
      {
        title: "Rotonde (verkeer)",
        url: "https://nl.wikipedia.org/wiki/Rotonde_(verkeer)",
        language: LINK_LANGUAGE.dutch,
      },
    ],
  },
  {
    id: "equal",
    junction: {
      id: "spieghelstraat-and-brederostraat",
      name: "Spieghelstraat & Brederostraat",
      kind: "plain",
      lat: 53.193922,
      lng: 6.574686,
    },
    title: "Priority to the right",
    dutch: "Rechts gaat voor",
    intro:
      "A quiet residential crossing with no signs, no lights and no markings. Picture yourself riding in from the south, the bottom of the drawing: one simple rule decides who goes.",
    order: [
      "Traffic coming from your right, on the east arm.",
      "You, riding in from the south.",
      "Traffic coming from your left, on the west arm — it waits for you.",
    ],
    /* eslint-disable no-magic-numbers -- each pair places a priority number, in metres from the junction centre; a name per number would say nothing */
    spots: [[[13, 0]], [[1, 13]], [[-13, 1]]],
    /* eslint-enable no-magic-numbers */
    takeaway: "No signs or teeth? Whoever comes from your right goes first — bike or car.",
    looks:
      "Nothing at all: no signs, no shark teeth and no traffic lights. Just two quiet streets that cross.",
    purpose:
      "When nothing says who goes first, traffic from your right goes first. The rule is the same for bikes and cars, so a car coming from your left waits for you.",
    tip: "Nothing to see? Look right. Whoever comes from your right goes first.",
    sketchAlt:
      "A sketch of two streets that cross with no markings. A yellow bike comes from the bottom and waits for a car that comes from its right.",
    links: [
      {
        title: "Priority to the right",
        url: "https://en.wikipedia.org/wiki/Priority_to_the_right",
        language: LINK_LANGUAGE.english,
      },
    ],
  },
  {
    id: "allgreen",
    junction: {
      id: "zonnelaan-and-eikenlaan",
      name: "Zonnelaan & Eikenlaan",
      kind: "signals",
      lat: 53.230764,
      lng: 6.541866,
    },
    title: "All directions green",
    dutch: "Tegelijk groen",
    intro:
      "A Groningen speciality: every bike light turns green at once while all cars wait. The junction becomes yours for a few seconds.",
    order: [
      "All cyclists, from every direction at once. No cyclist goes before another, so look at each other and give each other room.",
      "Cars: they stay behind their stop lines until the bike phase is over.",
    ],
    /* eslint-disable no-magic-numbers -- each pair places a priority number, in metres from the junction centre; a name per number would say nothing */
    spots: [
      [
        [-13, 2],
        [21, -18],
      ],
      [
        [6, 32],
        [31, -11],
      ],
    ],
    /* eslint-enable no-magic-numbers */
    takeaway: "All bikes go together — cross any way you like, but watch each other.",
    looks:
      "A junction with traffic lights where every bike light turns green at the same time, while all the car lights stay red.",
    purpose:
      "For a short while the junction is for bikes only, so you can cross in any direction with no cars turning across you. No cyclist goes before another here, not even the one from the right, so look at each other and give each other room.",
    tip: "All bikes green, all cars red. Then look at the other cyclists and agree who goes first.",
    sketchAlt:
      "A sketch of a crossing with traffic lights. Bikes come from all four sides on green, while cars wait at red behind the white lines where they stop.",
    links: [
      {
        title: "Tegelijk groen",
        url: "https://en.wikipedia.org/wiki/Tegelijk_groen",
        language: LINK_LANGUAGE.english,
      },
    ],
  },
  {
    id: "fietsstraat",
    junction: {
      id: "wilgenlaan-and-bessemoerstraat",
      name: "Wilgenlaan & Bessemoerstraat",
      kind: "priority",
      lat: 53.229256,
      lng: 6.548695,
    },
    title: "Bicycle street",
    dutch: "Fietsstraat",
    intro:
      "A street built for bikes where cars are allowed in as guests. You'll recognise it by the red surface from kerb to kerb.",
    order: [
      "Cyclists riding along the bicycle street.",
      "A car on the bicycle street — a guest, it follows at your pace.",
      "Traffic on the crossing street: the shark teeth tell it to wait.",
    ],
    /* eslint-disable no-magic-numbers -- each pair places a priority number, in metres from the junction centre; a name per number would say nothing */
    spots: [
      [
        [4, 14],
        [-1, -12],
      ],
      [[5, 23]],
      [
        [14, -5],
        [-14, 5],
      ],
    ],
    /* eslint-enable no-magic-numbers */
    takeaway: "On a bicycle street you set the pace; cars follow.",
    looks:
      'A street paved red from one side to the other. A sign at the start often says "fietsstraat" (bicycle street) and "auto te gast" (cars are guests).',
    purpose:
      "The street is laid out for bikes, and cars are expected to stay behind you rather than push past. The sign isn't an official traffic sign, so the usual rules about who goes first still apply.",
    tip: "Red from side to side: a street for bikes, with cars as guests.",
    sketchAlt:
      "A sketch of a street that is red from side to side. A yellow bike rides in the middle, and a car follows behind it.",
    links: [
      {
        title: "Bicycle boulevard",
        url: "https://en.wikipedia.org/wiki/Bicycle_boulevard",
        language: LINK_LANGUAGE.english,
      },
      {
        title: "Fietsstraat",
        url: "https://nl.wikipedia.org/wiki/Fietsstraat",
        language: LINK_LANGUAGE.dutch,
      },
    ],
  },
  {
    id: "bikebox",
    junction: {
      id: "westersingel-and-verlengde-visserstraat",
      name: "Westersingel & Verlengde Visserstraat",
      kind: "signals",
      lat: 53.218362,
      lng: 6.556246,
    },
    title: "Bike box & blind spot",
    dutch: "Fietsopstelstrook",
    intro:
      "At these lights cyclists get a red waiting area in front of the cars — find the red boxes with a white bicycle in the drawing. Waiting there keeps you visible, especially to lorry drivers.",
    order: [
      "Traffic on the crossing road, while your light is red.",
      "When your light turns green: cyclists waiting in the red box set off first.",
      "Cars and lorries behind the box follow.",
    ],
    /* eslint-disable no-magic-numbers -- each pair places a priority number, in metres from the junction centre; a name per number would say nothing */
    spots: [[[-26, 6]], [[10, 12]], [[6, 26]]],
    /* eslint-enable no-magic-numbers */
    takeaway: "Wait in the box where drivers can see you, never beside a lorry.",
    looks:
      "At traffic lights, a red area with a white bicycle painted in it, in front of the line where the cars stop. A bike lane leads up to it.",
    purpose:
      "This red area is the bike box. While the light is red, you wait in it, ahead of the cars, where drivers can see you. The place right beside the front of the lorry, where the driver sits, is called the blind spot. The driver can't see a bike there.",
    tip: "Wait in front of the lorry, never beside it. If you can't see the driver, the driver can't see you.",
    sketchAlt:
      "A sketch of a red box with a white bicycle, in front of a stop line. A yellow bike waits in the box and a lorry waits behind the line. A shaded area beside the lorry shows where its driver can't see.",
    links: [
      {
        title: "Advanced stop line",
        url: "https://en.wikipedia.org/wiki/Advanced_stop_line",
        language: LINK_LANGUAGE.english,
      },
      {
        title: "Vehicle blind spot",
        url: "https://en.wikipedia.org/wiki/Vehicle_blind_spot",
        language: LINK_LANGUAGE.english,
      },
    ],
  },
];
