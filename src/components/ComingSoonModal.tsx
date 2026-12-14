import { ArrowLeft } from "lucide-react";

import { backButton } from "@/components/MoreModal";
import { useI18n } from "@/hooks/use-i18n";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/** Shown when the visitor clicks a spot on the map that has no junction drawing yet. */
export function ComingSoonModal({ open, onBack }: { open: boolean; onBack: () => void }) {
  const { t } = useI18n();
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onBack()}>
      <DialogContent className="max-w-md gap-4 border p-5 shadow-pop sm:rounded-xl sm:p-6">
        <button type="button" onClick={onBack} className={`${backButton} justify-self-start`}>
          <ArrowLeft className="h-4 w-4" /> {t("backToMap")}
        </button>
        <DialogHeader>
          <DialogTitle className="font-display text-2xl leading-tight">
            {t("comingSoonTitle")}
          </DialogTitle>
          <DialogDescription className="text-sm">{t("comingSoonText")}</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
