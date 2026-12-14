import { useEffect, useRef, useState } from "react";
import { searchAddresses, type AddressResult } from "@/lib/address-search";

export function AddressPicker({
  label,
  value,
  currentName,
  onSelect,
}: {
  label: string;
  value: string | undefined;
  currentName: string;
  onSelect: (spot: string) => void;
}) {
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
    return () => {
      request.current++;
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
      if (found.length === 0)
        setMessage("No addresses found in Groningen. Try the street name and house number.");
    } catch {
      if (id === request.current)
        setMessage(
          "Address search couldn't load. Try again, or choose a junction or a spot on the map.",
        );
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
          placeholder="Street and house number in Groningen"
          autoComplete="off"
          className="w-full rounded-lg border bg-card px-3 py-2 text-sm font-normal"
        />
      </label>
      <button
        type="submit"
        disabled={loading || query.trim().length < 3}
        className="self-start rounded-lg border-[1.5px] border-primary bg-card px-3 py-1.5 text-sm font-semibold disabled:opacity-50"
      >
        {loading
          ? "Searching…"
          : `Find ${label.startsWith("From") ? "start" : "destination"} address`}
      </button>
      <div role="status" className="text-xs text-muted-foreground">
        {message ??
          (loading
            ? "Searching Groningen addresses…"
            : value
              ? `Current location: ${currentName}`
              : "Choose a search result to set this location.")}
      </div>
      {results.length > 0 && (
        <ul aria-label={`${label} address results`} className="flex flex-col gap-1">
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
