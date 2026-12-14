import type { BikeSpace } from "@/lib/bike-network";
import type { AlongItem } from "@/lib/types/AlongItem";
import type { SpaceText } from "@/lib/types/SpaceText";

export type RouteAlongProps = {
  along: AlongItem[];
  spaces: Record<BikeSpace, SpaceText>;
  /** how many plain crossings the route passes, which the list leaves out */
  plainCount: number;
  onOpen: (id: string) => void;
};
