import { Camera, ExternalLink, PencilRuler } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { loadMaps, onMapsRefused } from "@/lib/maps-loader";
import { cn } from "@/lib/utils";

type Status = "loading" | "ready" | "none" | "failed";

const messages: Record<Exclude<Status, "ready">, string> = {
  loading: "Loading street view…",
  none: "Google has no street view photos of this spot.",
  failed: "Street view couldn't load right now.",
};

function Panorama({ lat, lng, name }: { lat: number; lng: number; name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    let cancelled = false;
    const stop = onMapsRefused(() => setStatus("failed"));
    loadMaps()
      .then(() =>
        new google.maps.StreetViewService().getPanorama({
          location: { lat, lng },
          radius: 60,
          preference: google.maps.StreetViewPreference.NEAREST,
          sources: [google.maps.StreetViewSource.OUTDOOR],
        }),
      )
      .then(({ data }) => {
        const el = ref.current;
        const from = data.location?.latLng;
        const pano = data.location?.pano;
        if (cancelled || !el) return;
        if (!from || !pano) {
          setStatus("none");
          return;
        }
        // look from where the photo was taken towards the middle of the junction
        const east = (lng - from.lng()) * Math.cos((lat * Math.PI) / 180);
        const heading = (Math.atan2(east, lat - from.lat()) * 180) / Math.PI;
        new google.maps.StreetViewPanorama(el, {
          pano,
          pov: { heading, pitch: -5 },
          zoom: 0,
          addressControl: false,
          fullscreenControl: false,
          motionTracking: false,
          motionTrackingControl: false,
        });
        setStatus((s) => (s === "failed" ? s : "ready"));
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        const code = (error as { code?: unknown } | null)?.code;
        setStatus(code === "ZERO_RESULTS" ? "none" : "failed");
      });
    return () => {
      cancelled = true;
      stop();
    };
  }, [lat, lng]);

  return (
    <div className="relative aspect-square bg-card">
      <div ref={ref} className="absolute inset-0 isolate" aria-label={`Street view of ${name}`} />
      {status !== "ready" && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-card p-6 text-center text-sm text-muted-foreground">
          <p>{messages[status]}</p>
          {status !== "loading" && (
            <a
              href={`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lng}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-primary underline"
            >
              Open this spot in Google Maps <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

const choice =
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold transition-colors";

/** The drawing of a junction with a switch to real street view photos of the same spot. */
export function DrawingOrStreetView({
  lat,
  lng,
  name,
  children,
}: {
  lat: number;
  lng: number;
  name: string;
  children: ReactNode;
}) {
  const [street, setStreet] = useState(false);
  return (
    <>
      <div
        role="group"
        aria-label="Drawing or street view"
        className="mb-3 inline-flex gap-1 rounded-full border-2 border-foreground bg-card p-1"
      >
        <button
          type="button"
          aria-pressed={!street}
          onClick={() => setStreet(false)}
          className={cn(choice, street ? "hover:bg-muted" : "bg-primary text-primary-foreground")}
        >
          <PencilRuler className="h-4 w-4" /> Drawing
        </button>
        <button
          type="button"
          aria-pressed={street}
          onClick={() => setStreet(true)}
          className={cn(choice, street ? "bg-primary text-primary-foreground" : "hover:bg-muted")}
        >
          <Camera className="h-4 w-4" /> Street view
        </button>
      </div>
      <div className="overflow-hidden rounded-xl border-2 border-foreground shadow-pop">
        {/* the drawing stays in place underneath so its letters and hover state survive a look at the street */}
        <div hidden={street}>{children}</div>
        {street && <Panorama lat={lat} lng={lng} name={name} />}
      </div>
    </>
  );
}
