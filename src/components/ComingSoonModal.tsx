import { ArrowLeft } from "lucide-react";

import { backButton } from "@/components/MoreModal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/** Shown when the visitor clicks a spot on the map that has no junction drawing yet. */
export function ComingSoonModal({ open, onBack }: { open: boolean; onBack: () => void }) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onBack()}>
      <DialogContent className="max-w-md gap-4 border-2 border-foreground p-5 sm:rounded-2xl sm:p-6">
        <button type="button" onClick={onBack} className={`${backButton} justify-self-start`}>
          <ArrowLeft className="h-4 w-4" /> Back to the map
        </button>
        <DialogHeader>
          <DialogTitle className="font-display text-2xl leading-tight">Coming soon</DialogTitle>
          <DialogDescription className="text-sm">
            We haven't drawn this spot yet. Try clicking right on a crossing of two streets, or
            pick one of the dots on the map.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
