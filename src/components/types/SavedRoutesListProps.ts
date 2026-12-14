import type { SavedRoute } from "@/lib/saved-routes";

export type SavedRoutesListProps = {
  saved: SavedRoute[];
  /** the ends of the route on screen, so that its saved row is marked */
  from: string | undefined;
  to: string | undefined;
  onDelete: (id: string) => void;
};
