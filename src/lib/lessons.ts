import type { JunctionSummary } from "./junctions";

/**
 * One of the six guided steps: a rule taught on a real Groningen junction. The drawing is generated
 * from that junction's street data, so it matches the map and street view of the same spot.
 */
export type Lesson = {
  id: string;
  /** The real junction this step is drawn from (a row of the generated junction data). */
  junction: JunctionSummary;
  title: string;
  dutch: string;
  intro: string;
  /** Who goes first, strictly in order of priority. */
  order: string[];
  /**
   * Where each entry of `order` sits in the drawing, in metres from the junction centre
   * (x east, y south); entry 0 holds the spots for whoever goes first.
   */
  spots: [number, number][][];
  takeaway: string;
};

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
    spots: [
      [
        [10, 15],
        [-22, -27],
      ],
      [[18, -16]],
    ],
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
    spots: [[[-17, 15]], [[10, -9]], [[4, 33]]],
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
    spots: [[[13, 0]], [[1, 13]], [[-13, 1]]],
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
    spots: [[[-26, 6]], [[10, 12]], [[6, 26]]],
    takeaway: "Wait in the box where drivers can see you, never beside a lorry.",
  },
];
