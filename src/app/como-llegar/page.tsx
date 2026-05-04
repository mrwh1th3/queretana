import type { Metadata } from "next";
import { Suspense } from "react";
import { CloudSun } from "lucide-react";
import { ParkMap } from "@/components/park/park-map";

export const metadata: Metadata = {
  title: "Mapa",
  description:
    "Mapa interactivo del Parque La Queretana con puntos de interés y áreas del parque.",
};

export default function ComoLlegarPage() {
  return (
    <section className="fixed inset-0 z-10 overflow-hidden">
      <Suspense fallback={null}>
        <ParkMap />
      </Suspense>
      <div className="pointer-events-none absolute left-1/2 top-4 z-20 w-[92%] max-w-2xl -translate-x-1/2">
        <div className="glass-panel pointer-events-auto flex items-center justify-between rounded-full px-5 py-3 shadow-xl">
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="h-2.5 w-2.5 rounded-full bg-secondary shadow-[0_0_10px_rgba(1,110,33,0.6)]"
            />
            <span className="label-caps text-primary">PARQUE ABIERTO</span>
            <span className="hidden text-sm text-on-surface-variant sm:inline">
              Hasta 19:00
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden h-6 w-px bg-outline-variant sm:block" />
            <div className="flex items-center gap-2 text-on-surface">
              <CloudSun className="h-5 w-5 text-secondary" />
              <span className="text-base font-medium">24°C</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
