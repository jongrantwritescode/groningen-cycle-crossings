import type { JunctionKind } from "./junctions";
import type { PartId } from "./types/PartId";

export type { PartId } from "./types/PartId";

/** Everything a drawing can contain that has a rule attached, in the order it is numbered. */
export const partOrder = [
  "roundabout",
  "signals",
  "teeth",
  "stop",
  "bikebox",
  "cyclepath",
  "bikelane",
  "fietsstraat",
  "contra",
  "zebra",
  "mainroad",
  "street",
  "bus",
  "footpath",
] as const;
export const parts: Record<PartId, { label: string; dutch: string; description: string }> = {
  roundabout: {
    label: "Roundabout",
    dutch: "Rotonde",
    description:
      "Everyone goes round anticlockwise, bikes included. Traffic already on the roundabout goes before traffic entering. Stick out your right arm before you leave it.",
  },
  signals: {
    label: "Traffic lights",
    dutch: "Verkeerslichten",
    description:
      "Follow the small light with the bike symbol, not the big one for cars. At many Groningen junctions every bike light turns green together ('Tegelijk groen'), so cyclists can cross in any direction at once.",
  },
  teeth: {
    label: "Shark teeth",
    dutch: "Haaientanden",
    description:
      "A row of white triangles across a lane. Whoever has the points facing them must give way to all traffic on the road or path ahead. You don't have to stop if it is clear.",
  },
  stop: {
    label: "Stop line",
    dutch: "Stopstreep",
    description:
      "A solid white line with a stop sign: come to a complete stop, also on a bike, then give way to all crossing traffic.",
  },
  bikebox: {
    label: "Bike box",
    dutch: "Fietsopstelstrook (OFOS)",
    description:
      "A red waiting area for bikes in front of the cars' stop line. At a red light, ride past the queue and wait in the box, where every driver can see you; on green you set off first.",
  },
  cyclepath: {
    label: "Cycle path",
    dutch: "Fietspad",
    description:
      "A red path separated from the cars. Where one runs beside the road you must use it instead of the road. The arrows show whether it is one-way or carries bikes in both directions — keep right either way.",
  },
  bikelane: {
    label: "Bike lane",
    dutch: "Fietsstrook",
    description:
      "A red strip along the edge of the road. With a solid line cars must stay off it; with a dashed line they may cross it briefly. Nobody may park on it.",
  },
  fietsstraat: {
    label: "Bicycle street",
    dutch: "Fietsstraat – auto te gast",
    description:
      "The whole street is red and built for bikes; cars are allowed in as guests. Drivers are expected to stay behind you and keep their speed down.",
  },
  contra: {
    label: "One-way, except bikes",
    dutch: "Uitgezonderd fietsers",
    description:
      "Cars may only drive one way here, but a sign reading 'uitgezonderd' with a bike lets you ride against the flow. Keep well to the right — drivers may not expect you.",
  },
  zebra: {
    label: "Zebra crossing",
    dutch: "Zebrapad",
    description:
      "Pedestrians who are on the zebra, or clearly about to step onto it, go first — before cars and before you on a bike.",
  },
  mainroad: {
    label: "Main road",
    dutch: "Rijbaan",
    description:
      "The carriageway for cars, buses and lorries, driving on the right. If there is a cycle path or bike lane alongside, that is where you ride.",
  },
  street: {
    label: "Local street",
    dutch: "Woonstraat",
    description:
      "No separate space for bikes: you share the street and keep right. Where a local street meets another road without signs or shark teeth, traffic coming from the right goes first.",
  },
  bus: {
    label: "Bus lane",
    dutch: "Busbaan",
    description:
      "Reserved for buses. Don't cycle on it, and when you cross one remember that buses are fast, quiet and often have their own traffic lights.",
  },
  footpath: {
    label: "Footpath",
    dutch: "Voetpad",
    description:
      "For pedestrians only. Cycling on the pavement is not allowed — get off and walk your bike if you need to use it.",
  },
};

export const kinds: Record<
  JunctionKind,
  /** `order` is listed strictly in order of priority: first entry goes first. */
  { label: string; intro: string; order: string[]; takeaway: string }
> = {
  roundabout: {
    label: "Roundabout",
    intro:
      "Everyone circles anticlockwise here. In town, cyclists on the red ring usually go before cars entering or leaving — where there are shark teeth, they show who has to wait.",
    order: [
      "Cyclists on the red ring, and cars that are going round the roundabout.",
      "Cars turning off the roundabout, once no cyclists are on the ring in front of them.",
      "Traffic waiting to enter the roundabout.",
    ],
    takeaway: "Ride anticlockwise, check which way the teeth point, and signal before you leave.",
  },
  signals: {
    label: "Traffic-light junction",
    intro:
      "Traffic lights decide who goes here. Watch the small bike lights rather than the big ones for cars.",
    order: [
      "Whoever has a green light.",
      "Among those with green: traffic going straight on, and pedestrians crossing.",
      "Traffic turning across them — it lets the others pass first.",
    ],
    takeaway:
      "Wait for your own bike light — and when it's green, still watch for turning traffic.",
  },
  priority: {
    label: "Priority junction",
    intro:
      "No traffic lights: the shark teeth on the ground decide who goes first. If the points face you, you wait.",
    order: [
      "Everyone on the road or path that has no shark teeth — bikes as well as cars.",
      "Traffic facing the shark teeth, once the way is clear.",
    ],
    takeaway: "Teeth pointing at you = give way to everything on the road or path ahead.",
  },
  plain: {
    label: "Junction",
    intro:
      "No lights or shark teeth are recorded here, so look for signs. Where there are none, traffic coming from your right goes first.",
    order: [
      "Traffic coming from the right — whether it's a bike or a car.",
      "Then, between traffic coming from opposite directions: traffic going straight on.",
      "Last: traffic turning left across oncoming traffic.",
    ],
    takeaway:
      "No signs, no teeth, no lights? Whoever comes from the right goes first — bike or car.",
  },
};
