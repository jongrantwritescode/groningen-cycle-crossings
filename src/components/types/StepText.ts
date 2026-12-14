/** What a guided step says about its junction, in place of the general text for that kind. */
export type StepText = {
  eyebrow: string;
  title: string;
  intro: string;
  order: string[];
  takeaway: string;
  /** metres from the centre (x east, y south), per entry of `order` */
  spots: [number, number][][];
};
