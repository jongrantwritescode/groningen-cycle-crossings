/** Lines drawn under the pins: the citywide bike space, or a planned route. */
export type MapLine = {
  id: string;
  /** bike = red bike space, road = shared with cars, outline = white edge under a route */
  tone: "bike" | "road" | "outline";
  weight: number;
  opacity?: number;
  paths: [lat: number, lng: number][][];
};
