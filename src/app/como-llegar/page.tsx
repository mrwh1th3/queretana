import type { Metadata } from "next";
import { Suspense } from "react";
import { Navigation } from "lucide-react";
import { ParkMap } from "@/components/park/park-map";
import { park } from "@/content/park";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Mapa",
  description:
    "Mapa interactivo del Parque La Queretana con puntos de interés y áreas del parque.",
};

export const revalidate = 60;

function getParkStatus(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Mexico_City",
    hour: "numeric",
    hour12: false,
  }).formatToParts(now);
  const raw = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const hour = raw >= 24 ? 0 : raw;
  const { opens, closes } = park.hours;

  if (hour >= opens && hour < closes) {
    return {
      open: true,
      label: "PARQUE ABIERTO",
      detail: `Cierra a las ${closes}:00`,
    };
  }
  return {
    open: false,
    label: "PARQUE CERRADO",
    detail:
      hour < opens
        ? `Abre a las ${opens}:00`
        : `Abre mañana a las ${opens}:00`,
  };
}

export default function ComoLlegarPage() {
  const status = getParkStatus(new Date());

  return (
    <section className="fixed inset-0 z-10 overflow-hidden">
      <Suspense fallback={null}>
        <ParkMap />
      </Suspense>
      <div className="pointer-events-none absolute left-1/2 top-4 z-20 w-[92%] max-w-2xl -translate-x-1/2">
        <div className="glass-panel pointer-events-auto flex items-center justify-center gap-3 rounded-full px-5 py-3 shadow-xl">
          <span
            aria-hidden
            className={cn(
              "h-2.5 w-2.5 rounded-full",
              status.open
                ? "bg-secondary shadow-[0_0_10px_rgba(1,110,33,0.6)]"
                : "bg-outline",
            )}
          />
          <span
            className={cn(
              "label-caps",
              status.open ? "text-primary" : "text-on-surface-variant",
            )}
          >
            {status.label}
          </span>
          <span className="hidden text-sm text-on-surface-variant sm:inline">
            {status.detail}
          </span>
        </div>
      </div>

      <a
        href={`https://www.google.com/maps/dir/?api=1&destination=${park.coords.lat},${park.coords.lng}`}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Abrir indicaciones a Parque La Queretana en Google Maps"
        className="pointer-events-auto fixed bottom-24 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/30 transition-all hover:bg-primary/90 active:scale-95 md:bottom-6 md:right-6"
      >
        <Navigation className="h-4 w-4" />
        Abrir en Google Maps
      </a>
    </section>
  );
}
