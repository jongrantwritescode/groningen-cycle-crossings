import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { useMemo } from "react";

import { JunctionScene } from "@/components/JunctionScene";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { fetchJunction } from "@/lib/junctions";
import { useI18n } from "@/hooks/use-i18n";
import { buildScene } from "@/lib/scene-model";
import { cn } from "@/lib/utils";

import type { Gallery, JunctionSummary } from "@/lib/junctions";

export const backButton =
  "inline-flex items-center gap-1.5 rounded-lg border-[1.5px] border-primary bg-card px-3 py-1.5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground";

/** A still picture of a real junction: same drawing as the pop-up, without motion or letters. */
function Thumb({ junction }: { junction: JunctionSummary }) {
  const { t } = useI18n();
  const { data, isError } = useQuery({
    queryKey: ["junction", junction.id],
    queryFn: () => fetchJunction(junction.id),
    staleTime: Infinity,
  });
  const model = useMemo(() => (data ? buildScene(data) : null), [data]);
  if (!model) {
    return (
      <div className="flex aspect-square items-center justify-center bg-muted p-3 text-center text-xs text-muted-foreground">
        {isError ? t("pictureFailed") : t("drawingThumb")}
      </div>
    );
  }
  return <JunctionScene model={model} name={junction.name} still />;
}

export function MoreModal({
  gallery,
  backLabel,
  onPick,
  onBack,
  onClose,
}: {
  gallery: Gallery | null;
  backLabel: string;
  onPick: (id: string) => void;
  onBack: () => void;
  onClose: () => void;
}) {
  const { m } = useI18n();
  const kinds = m.kinds;
  const items = gallery?.items ?? [];
  const text = gallery ? m.galleries[gallery.id] : undefined;
  return (
    <Dialog open={gallery !== null} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="top-[3dvh] max-h-[94dvh] max-w-4xl translate-y-0 gap-4 overflow-y-auto border p-5 shadow-pop sm:rounded-xl sm:p-6">
        <button
          type="button"
          onClick={onBack}
          className={cn(backButton, "self-start justify-self-start")}
        >
          <ArrowLeft className="h-4 w-4" /> {backLabel}
        </button>
        <DialogHeader>
          <DialogTitle className="font-display text-2xl leading-tight sm:text-3xl">
            {text?.title ?? gallery?.title}
          </DialogTitle>
          <DialogDescription className="text-sm">
            {text?.description ?? gallery?.description}
          </DialogDescription>
        </DialogHeader>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {items.map(({ junction, level }, i) => (
            <li key={junction.id}>
              <button
                type="button"
                onClick={() => onPick(junction.id)}
                className="flex h-full w-full flex-col overflow-hidden rounded-lg border bg-card text-left transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-pop"
              >
                <Thumb junction={junction} />
                <span className="flex min-w-0 flex-col gap-1 border-t px-3 py-2">
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent">
                    <span className="flex gap-0.5" aria-hidden="true">
                      {items.map((_, bar) => (
                        <span
                          key={bar}
                          className={cn(
                            "h-2.5 w-1.5 rounded-sm",
                            bar <= i ? "bg-primary" : "bg-border",
                          )}
                        />
                      ))}
                    </span>
                    {level ? (text?.levels[i] ?? level) : kinds[junction.kind].label}
                  </span>
                  <span className="font-semibold leading-tight">{junction.name}</span>
                  {level && (
                    <span className="text-xs text-muted-foreground">
                      {kinds[junction.kind].label}
                    </span>
                  )}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
