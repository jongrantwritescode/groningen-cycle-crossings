import type { JunctionKind } from "@/lib/junctions";

export type ExplorePanelProps = {
  /** the kind of junction that the legend narrows the dots to, if any */
  filter: JunctionKind | undefined;
  onOpen: (id: string) => void;
};
