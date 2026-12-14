import { Link } from "@tanstack/react-router";
import { ArrowLeftRight, X } from "lucide-react";

import { AddressPicker } from "@/components/AddressPicker";
import { BikeSpaceKey } from "@/components/SiteChrome";
import { useI18n } from "@/hooks/use-i18n";
import { junctions } from "@/lib/junctions";
import { ADDRESS_ENTRY, ends, routeDotKinds, spotPattern } from "@/lib/plan-page";
import { cn } from "@/lib/utils";

import { kindDot } from "./junction-kind-dot";
import { field, smallButton } from "./plan-styles";

import type { RouteEndsFormProps } from "./types/RouteEndsFormProps";

/** RouteEndsForm - Where the ride starts and ends: junction pickers or address fields, swap and clear. */
export function RouteEndsForm({ from, to, entry, setEnds, nameOf }: RouteEndsFormProps) {
  const { m, t } = useI18n();
  const byAddress = entry === ADDRESS_ENTRY;

  const picker = (
    label: string,
    value: string | undefined,
    set: (next: string | undefined) => void,
  ) => (
    <label className="flex flex-col gap-1.5 text-sm font-semibold">
      {label}
      <select
        value={value ?? ""}
        onChange={(event) => set(event.target.value || undefined)}
        className={field}
      >
        <option value="">{t("chooseJunction")}</option>
        {value && spotPattern.test(value) && <option value={value}>{nameOf(value)}</option>}
        {junctions.map((j) => (
          <option key={j.id} value={j.id}>
            {j.name}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className="flex flex-col gap-3">
      <nav aria-label={t("entryOptions")} className="flex gap-2">
        <Link
          to="/plan"
          search={ends(from, to)}
          aria-current={!entry ? "page" : undefined}
          className={cn(smallButton, !entry && "bg-primary text-primary-foreground")}
        >
          {t("chooseJunctions")}
        </Link>
        <Link
          to="/plan"
          search={{ ...ends(from, to), entry: ADDRESS_ENTRY }}
          aria-current={entry ? "page" : undefined}
          className={cn(smallButton, entry && "bg-primary text-primary-foreground")}
        >
          {t("enterAddresses")}
        </Link>
      </nav>
      {byAddress ? (
        <>
          <AddressPicker
            label={t("fromAddress")}
            end="start"
            value={from}
            currentName={nameOf(from)}
            onSelect={(spot) => setEnds(spot, to)}
          />
          <AddressPicker
            label={t("toAddress")}
            end="destination"
            value={to}
            currentName={nameOf(to)}
            onSelect={(spot) => setEnds(from, spot)}
          />
          <p className="text-xs text-muted-foreground">
            {t("addressesFrom")}{" "}
            <a href="https://www.pdok.nl/" target="_blank" rel="noreferrer" className="underline">
              PDOK / BAG
            </a>
            {t("addressesHelp")}
          </p>
        </>
      ) : (
        <>
          {picker(t("from"), from, (next) => setEnds(next, to))}
          {picker(t("to"), to, (next) => setEnds(from, next))}
        </>
      )}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className={smallButton}
          disabled={!from && !to}
          onClick={() => setEnds(to, from)}
        >
          <ArrowLeftRight className="h-4 w-4" /> {t("swap")}
        </button>
        <button
          type="button"
          className={smallButton}
          disabled={!from && !to}
          onClick={() => setEnds(undefined, undefined)}
        >
          <X className="h-4 w-4" /> {t("clear")}
        </button>
      </div>
      <BikeSpaceKey />
      <div aria-label={t("routeDots")} className="rounded-lg border bg-card p-3">
        <p className="text-xs font-semibold">{t("routeDotsText")}</p>
        <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-2 text-xs">
          {routeDotKinds.map((kind) => (
            <li key={kind} className="flex items-center gap-1.5">
              <span className={cn("h-2.5 w-2.5 shrink-0 rounded-full", kindDot[kind])} />
              {m.kinds[kind].label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
