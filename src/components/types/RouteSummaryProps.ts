import type { BikeSpace } from "@/lib/bike-network";
import type { JunctionOnRoute } from "@/lib/route-planner";
import type { PlannedRoute } from "@/lib/route-planner";
import type { SpaceShare } from "@/lib/types/SpaceShare";
import type { SpaceText } from "@/lib/types/SpaceText";

export type RouteSummaryProps = {
  route: PlannedRoute;
  perSpace: SpaceShare[];
  spaces: Record<BikeSpace, SpaceText>;
  /** the junctions along the route that have rules to show */
  marked: JunctionOnRoute[];
};
