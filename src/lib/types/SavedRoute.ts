/** A planned route the visitor chose to keep. Kept in this browser only (local storage) for now. */
export type SavedRoute = {
  id: string;
  name: string;
  /** a junction id or "lat,lng", as in the planning page's address */
  from: string;
  to: string;
  metres: number;
  savedAt: number;
};
