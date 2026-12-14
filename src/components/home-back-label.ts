import { MODAL_TYPE } from "@/lib/modal-history";

import type { I18n } from "@/hooks/use-i18n";
import type { ModalEntry } from "@/lib/modal-history";

/** home-back-label - The text of the Back button in the home page's pop-ups: where Back leads. */
export function backLabelFor(
  { m, t }: Pick<I18n, "m" | "t">,
  previous: ModalEntry | undefined,
  exploring: boolean,
): string {
  if (!previous) return exploring ? t("backToMap") : t("backToSteps");
  if (previous.type === MODAL_TYPE.gallery) return t("backToSixJunctions");
  if (previous.type === MODAL_TYPE.explainer) return t("backToSketch");
  return t("backToNamed", { name: m.lessons[previous.id]?.title ?? t("backToTheJunction") });
}
