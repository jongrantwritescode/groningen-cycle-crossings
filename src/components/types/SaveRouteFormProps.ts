export type SaveRouteFormProps = {
  name: string;
  setName: (name: string) => void;
  /** the name that the route is saved under when the field is left empty */
  suggested: string;
  /** what happened to the last save or delete, if anything */
  notice: string | null;
  onSave: () => void;
};
