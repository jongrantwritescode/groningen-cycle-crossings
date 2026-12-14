import type { Lesson } from "./types/Lesson";

export type { Lesson } from "./types/Lesson";

/** lessons - The six guided steps, each a rule taught on one real Groningen junction. */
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
      "All cyclists, from every direction at once. When two cyclists meet, the one coming from the right goes first.",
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
  },
];
