import type { Metadata } from "next";
import { AttractionsExplorer } from "@/components/park/attractions-explorer";
import { attractions } from "@/content/attractions";

export const metadata: Metadata = {
  title: "Atracciones",
  description:
    "Conoce todo lo que ofrece el Parque La Queretana: senderos, ciclovía, lagos, juegos, áreas para mascotas y mucho más.",
};

export default function AtraccionesPage() {
  return (
    <div className="mx-auto max-w-7xl px-margin-page py-12 sm:py-16">
      <header className="mb-gutter flex flex-col gap-unit">
        <span className="label-caps text-on-surface-variant">
          Recorrido del parque
        </span>
        <h1 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] text-primary sm:text-5xl">
          Atracciones
        </h1>
        <p className="max-w-xl text-base text-on-surface-variant">
          Más de una docena de espacios para que cada visita se sienta distinta:
          desde caminar entre lagos hasta encontrar la salida del laberinto.
        </p>
      </header>

      <AttractionsExplorer attractions={attractions} />
    </div>
  );
}
