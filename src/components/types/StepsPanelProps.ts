export type StepsPanelProps = {
  /** ids of the steps and junctions that the visitor has opened */
  visited: ReadonlySet<string>;
  allDone: boolean;
  onOpen: (id: string) => void;
  onOpenGallery: (id: string) => void;
};
