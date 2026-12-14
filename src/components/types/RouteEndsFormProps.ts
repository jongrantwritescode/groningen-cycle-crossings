export type RouteEndsFormProps = {
  from: string | undefined;
  to: string | undefined;
  /** "address" when the visitor types addresses rather than picking junctions */
  entry: string | undefined;
  setEnds: (from: string | undefined, to: string | undefined) => void;
  nameOf: (value: string | undefined) => string;
};
