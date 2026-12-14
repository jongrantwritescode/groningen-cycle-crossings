/** A Wikipedia article that tells more about what a step teaches. */
export type LessonLink = {
  /** the article's own title, shown as written */
  title: string;
  url: string;
  /** the language that the article is written in */
  language: "en" | "nl";
};
