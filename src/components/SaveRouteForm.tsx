import { Save } from "lucide-react";

import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";

import { field, smallButton } from "./plan-styles";

import type { SaveRouteFormProps } from "./types/SaveRouteFormProps";

/** SaveRouteForm - Saves the planned route in this browser under a name that the visitor may change. */

/** The longest name that a saved route may have. */
const NAME_MAX_LENGTH = 80;

export function SaveRouteForm({ name, setName, suggested, notice, onSave }: SaveRouteFormProps) {
  const { t } = useI18n();
  return (
    <form
      className="flex flex-col gap-2 rounded-lg bg-callout p-4 text-callout-foreground"
      onSubmit={(event) => {
        event.preventDefault();
        onSave();
      }}
    >
      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        {t("saveThisRoute")}
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={suggested}
          maxLength={NAME_MAX_LENGTH}
          className={cn(field, "text-foreground")}
        />
      </label>
      <button
        type="submit"
        className={cn(smallButton, "self-start bg-primary text-primary-foreground")}
      >
        <Save className="h-4 w-4" /> {t("saveRoute")}
      </button>
      <p className="text-xs" role="status">
        {notice ?? t("browserOnly")}
      </p>
    </form>
  );
}
