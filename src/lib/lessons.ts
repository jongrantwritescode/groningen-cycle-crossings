export type SceneId = "sharkteeth" | "roundabout" | "allgreen" | "fietsstraat" | "equal" | "bikebox";

export type ScenePart = {
  id: string;
  label: string;
  dutch: string;
  description: string;
};

/** One of the six guided steps: a simplified teaching drawing pinned to a real junction. */
export type Lesson = {
  id: string;
  /** Street names, as returned by Google geocoding. */
  location: string;
  lat: number;
  lng: number;
  title: string;
  dutch: string;
  intro: string;
  /** Who goes first, strictly in order of priority. */
  order: string[];
  takeaway: string;
  scene: SceneId;
  parts: ScenePart[];
};

// Coordinates come from Google Geocoding (looked up once, stored with the record).
export const lessons: Lesson[] = [
  {
    id: "sharkteeth",
    location: "Verlengde Hereweg & Helper Brink",
    lat: 53.1989998,
    lng: 6.5794569,
    title: "Shark teeth & give way",
    dutch: "Haaientanden",
    intro:
      "You ride up a side street towards a busier road. The white triangles on the ground tell you who goes first.",
    order: [
      "Cars and cyclists already on the main road.",
      "You — waiting behind the shark teeth until it is clear.",
    ],
    takeaway: "Teeth pointing at you = you wait for everyone on the road you are joining.",
    scene: "sharkteeth",
    parts: [
      {
        id: "teeth",
        label: "Shark teeth",
        dutch: "Haaientanden",
        description:
          "A row of white triangles pointing at you. You must give way to all traffic on the road ahead — cars, buses and other cyclists. You don't have to stop if it is clear.",
      },
      {
        id: "yield",
        label: "Give way sign",
        dutch: "Bord B6",
        description:
          "The upside-down triangle says the same as the shark teeth: let traffic on the crossing road go first. Sign and teeth usually come together.",
      },
      {
        id: "lane",
        label: "Bike lane",
        dutch: "Fietsstrook",
        description:
          "A red strip on the road, on the right-hand side. With a solid line cars must stay off it; with a dashed line they may cross it briefly. Nobody may park on it.",
      },
      {
        id: "priority",
        label: "Priority road sign",
        dutch: "Bord B1",
        description:
          "The yellow diamond tells people on the main road that side streets must wait for them — including for cyclists riding along it.",
      },
      {
        id: "you",
        label: "You, waiting",
        dutch: "Voorrang verlenen",
        description:
          "Slow down before the teeth, look left, right and left again, and only roll on when you won't make anyone brake.",
      },
    ],
  },
  {
    id: "roundabout",
    location: "Paterswoldseweg & Laan Corpus den Hoorn",
    lat: 53.1941442,
    lng: 6.5552369,
    title: "Roundabout with a bike ring",
    dutch: "Rotonde",
    intro:
      "Cyclists get their own red ring around the roundabout. In town, cars usually have to wait for you — but always check the markings.",
    order: [
      "Cyclists on the red ring.",
      "Cars already on the roundabout; they wait for the ring when they leave.",
      "The car waiting to enter.",
    ],
    takeaway: "Ride anticlockwise, check the teeth, and stick your arm out when you leave.",
    scene: "roundabout",
    parts: [
      {
        id: "ring",
        label: "Bike ring",
        dutch: "Fietspad rond de rotonde",
        description:
          "A separate red path circling the roundabout. Inside towns, cyclists on the ring normally have priority over cars entering and leaving.",
      },
      {
        id: "teeth",
        label: "Shark teeth for cars",
        dutch: "Haaientanden",
        description:
          "Teeth before the red ring mean drivers must let you pass. If the teeth are on the bike path instead, the roles flip and you wait.",
      },
      {
        id: "direction",
        label: "Direction of travel",
        dutch: "Bord D1",
        description:
          "The blue sign with arrows: everyone goes anticlockwise, bikes included. Never take a shortcut the wrong way round the ring.",
      },
      {
        id: "signal",
        label: "Hand signal",
        dutch: "Richting aangeven",
        description:
          "Stick out your right arm before your exit. Drivers waiting to enter then know whether you will cross in front of them or turn off.",
      },
      {
        id: "car",
        label: "Car waiting to enter",
        dutch: "Voorrang verlenen",
        description:
          "This driver first gives way to cyclists on the ring, then to cars already on the roundabout. Make eye contact — don't assume you were seen.",
      },
    ],
  },
  {
    id: "allgreen",
    location: "Zonnelaan & Eikenlaan",
    lat: 53.2307839,
    lng: 6.541924,
    title: "All directions green",
    dutch: "Tegelijk groen",
    intro:
      "A Groningen speciality: every bike light turns green at once while all cars wait. The junction becomes yours for a few seconds.",
    order: [
      "All cyclists, from every direction at once — among them, the one coming from the right.",
      "Cars: they stay behind the stop line until the bike phase is over.",
    ],
    takeaway: "All bikes go together — cross any way you like, but watch each other.",
    scene: "allgreen",
    parts: [
      {
        id: "light",
        label: "Bike traffic light",
        dutch: "Fietsverkeerslicht",
        description:
          "Small lights with a bike symbol are yours; ignore the big car lights. A sign reading 'Tegelijk groen' tells you all cyclists get green together.",
      },
      {
        id: "cars",
        label: "Cars held at red",
        dutch: "Stopstreep",
        description:
          "During the bike phase every car light is red, and cars stop behind the white stop line. No turning cars can cut across you.",
      },
      {
        id: "diagonal",
        label: "Diagonal crossing",
        dutch: "Schuin oversteken",
        description:
          "Turning left? You may ride straight across the middle in one go instead of crossing in two steps.",
      },
      {
        id: "each-other",
        label: "Cyclists meeting",
        dutch: "Rechts gaat voor",
        description:
          "Bikes come from all four sides at once. Officially the one coming from your right goes first; in practice keep a steady line, make eye contact and don't stop suddenly.",
      },
    ],
  },
  {
    id: "fietsstraat",
    location: "J.C. Kapteynlaan, near Korreweg",
    lat: 53.2282857,
    lng: 6.5692978,
    title: "Bicycle street",
    dutch: "Fietsstraat",
    intro:
      "A street built for bikes where cars are allowed in as guests. You'll recognise it by the red surface from kerb to kerb.",
    order: [
      "Cyclists riding along the bicycle street.",
      "The car behind them — a guest, it follows at your pace.",
      "The car coming out of the exit: it gives way to everyone, pedestrians included.",
    ],
    takeaway: "On a bicycle street you set the pace; cars follow.",
    scene: "fietsstraat",
    parts: [
      {
        id: "surface",
        label: "Red road surface",
        dutch: "Rood asfalt",
        description:
          "Red means bike space. Here the whole street is red, so cyclists use the full lane rather than hugging the kerb.",
      },
      {
        id: "sign",
        label: "Bicycle street sign",
        dutch: "Fietsstraat – auto te gast",
        description:
          "'Car is a guest.' Drivers are expected to keep to a low speed, stay behind you and only overtake when there is plenty of room.",
      },
      {
        id: "guest",
        label: "Car as a guest",
        dutch: "Auto te gast",
        description:
          "This driver stays behind the cyclists. You don't have to squeeze over to let cars through — but stay predictable and keep right.",
      },
      {
        id: "abreast",
        label: "Riding side by side",
        dutch: "Naast elkaar fietsen",
        description:
          "Two cyclists may ride next to each other in the Netherlands, as long as you don't block others. Three in a row is not allowed.",
      },
      {
        id: "exit",
        label: "Exit across the pavement",
        dutch: "Uitrit",
        description:
          "Where a side street crosses a continuous pavement, it counts as an exit. Anyone coming out of it gives way to everybody, pedestrians included.",
      },
    ],
  },
  {
    id: "equal",
    location: "H.W. Mesdagstraat & Taco Mesdagstraat",
    lat: 53.2166827,
    lng: 6.552583,
    title: "Priority to the right",
    dutch: "Rechts gaat voor",
    intro:
      "A quiet residential crossing with no signs, no lights and no markings. One simple rule decides who goes.",
    order: [
      "The car coming from your right.",
      "You, on the bike.",
      "The car coming from your left — it waits for you.",
    ],
    takeaway: "No signs or teeth? Whoever comes from your right goes first — bike or car.",
    scene: "equal",
    parts: [
      {
        id: "you",
        label: "You, riding north",
        dutch: "Jij",
        description:
          "You count as a full 'driver' here. The right-hand rule works for bikes exactly as it does for cars.",
      },
      {
        id: "right",
        label: "Car from your right",
        dutch: "Verkeer van rechts",
        description:
          "This car comes from your right, so it goes first. Slow down early so the driver can see that you are giving way.",
      },
      {
        id: "left",
        label: "Car from your left",
        dutch: "Verkeer van links",
        description:
          "For this driver, you are the one coming from the right — so they must wait for you. Check that they really are slowing down.",
      },
      {
        id: "nomarks",
        label: "No markings at all",
        dutch: "Gelijkwaardige kruising",
        description:
          "No shark teeth, no signs, no lights: this is an 'equal' junction. That absence is your cue to use the right-hand rule.",
      },
      {
        id: "zone",
        label: "30 zone",
        dutch: "Zone 30",
        description:
          "Residential areas are usually 30 km/h zones, and almost every crossing inside them is an equal junction.",
      },
    ],
  },
  {
    id: "bikebox",
    location: "Paterswoldseweg & Parkweg",
    lat: 53.2067163,
    lng: 6.5581879,
    title: "Bike box & blind spot",
    dutch: "Fietsopstelstrook",
    intro:
      "At a red light, cyclists get a waiting area in front of the cars. It keeps you visible — especially to lorry drivers.",
    order: [
      "Traffic crossing on the other road while your light is red.",
      "You, turning right on red — allowed by the sign, after giving way.",
      "When the light turns green: cyclists in the bike box set off first, then the lorry behind them.",
    ],
    takeaway: "Wait in front where drivers can see you, never beside a lorry.",
    scene: "bikebox",
    parts: [
      {
        id: "box",
        label: "Bike box",
        dutch: "Opgeblazen fietsopstelstrook (OFOS)",
        description:
          "The red box ahead of the car stop line is for bikes only. Roll past the queue and wait here; you set off first when the light turns green.",
      },
      {
        id: "blindspot",
        label: "Lorry blind spot",
        dutch: "Dode hoek",
        description:
          "The driver cannot see the area right beside and just in front of the cab. Never wait next to a lorry that may turn right — stay well ahead or well behind.",
      },
      {
        id: "rightfree",
        label: "Right turn free for bikes",
        dutch: "Rechtsaf voor fietsers vrij",
        description:
          "With this sign you may turn right on red. You still give way to everyone else, including pedestrians crossing.",
      },
      {
        id: "lane",
        label: "Feeder bike lane",
        dutch: "Fietsstrook",
        description:
          "The red lane on the right leads you past waiting cars into the box. Watch for doors opening and for cars drifting right.",
      },
    ],
  },
];
