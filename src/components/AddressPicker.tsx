import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/hooks/use-i18n";
import { searchAddresses } from "@/lib/address-search";

import type { AddressResult } from "@/lib/address-search";

/** AddressPicker - Searches Groningen addresses on submit and sets one end of a planned ride. */

const RIDE_END = { start: "start", destination: "destination" } as const;
/** Shorter queries match too much of the city to be useful. */
const MIN_QUERY_LENGTH = 3;

export function AddressPicker({
  label,
  end,
  value,
  currentName,
  onSelect,
}: {
  label: string;
  /** which end of the ride this picker sets */
  end: "start" | "destination";
  value: string | undefined;
  currentName: string;
  onSelect: (spot: string) => void;
}) {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<AddressResult[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const request = useRef(0);
  const controller = useRef<AbortController | null>(null);
  const chosen = useRef<string | null>(null);
  useEffect(() => {
    request.current++;
    controller.current?.abort();
    setLoading(false);
    setResults([]);
    setMessage(null);
    if (value !== chosen.current) setQuery(currentName);
    // The cleanup bumps the live counter on purpose, so that a search still in flight is
    // ignored; it holds the ref itself, not a copy of its value.
    const requests = request;
    return () => {
      requests.current++;
      controller.current?.abort();
    };
  }, [value, currentName]);

  const search = async () => {
    controller.current?.abort();
    const abort = new AbortController();
    controller.current = abort;
    const id = ++request.current;
    setLoading(true);
    setResults([]);
    setMessage(null);
    try {
      const found = await searchAddresses(query, abort.signal);
      if (id !== request.current) return;
      setResults(found);
      if (found.length === 0) setMessage(t("noAddresses"));
    } catch {
      if (id === request.current) setMessage(t("addressFailed"));
    } finally {
      if (id === request.current) setLoading(false);
    }
  };

  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        void search();
      }}
    >
      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        {label}
        <input
          value={query}
          onChange={(event) => {
            request.current++;
            controller.current?.abort();
            setLoading(false);
            setResults([]);
            setMessage(null);
            setQuery(event.target.value);
          }}
          required
          minLength={3}
          maxLength={160}
          placeholder={t("addressPlaceholder")}
          autoComplete="off"
          className="w-full rounded-lg border bg-card px-3 py-2 text-sm font-normal"
        />
      </label>
      <button
        type="submit"
        disabled={loading || query.trim().length < MIN_QUERY_LENGTH}
        className="self-start rounded-lg border-[1.5px] border-primary bg-card px-3 py-1.5 text-sm font-semibold disabled:opacity-50"
      >
        {loading ? t("searching") : end === RIDE_END.start ? t("findStart") : t("findDestination")}
      </button>
      <div role="status" className="text-xs text-muted-foreground">
        {message ??
          (loading
            ? t("searchingAddresses")
            : value
              ? t("currentLocation", { name: currentName })
              : t("chooseResult"))}
      </div>
      {results.length > 0 && (
        <ul aria-label={t("addressResults", { label })} className="flex flex-col gap-1">
          {results.map((result) => (
            <li key={result.id}>
              <button
                type="button"
                className="w-full rounded-lg border bg-card px-3 py-2 text-left text-sm hover:border-primary"
                onClick={() => {
                  chosen.current = result.spot;
                  setQuery(result.label);
                  setResults([]);
                  setMessage(null);
                  onSelect(result.spot);
                }}
              >
                {result.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
