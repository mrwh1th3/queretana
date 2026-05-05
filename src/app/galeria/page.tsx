import type { Metadata } from "next";
import Link from "next/link";
import { Camera } from "lucide-react";

export const metadata: Metadata = {
  title: "Galería",
  description:
    "Próximamente: imágenes del Parque La Queretana — lagos, senderos, jardines y momentos en familia.",
};

export default function GaleriaPage() {
  return (
    <div className="mx-auto max-w-2xl px-margin-page py-16 text-center sm:py-24">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary-fixed text-on-primary-fixed">
        <Camera className="h-7 w-7" />
      </span>
      <h1 className="mt-6 text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] text-primary sm:text-5xl">
        Galería
      </h1>
      <p className="mx-auto mt-4 max-w-md text-base text-on-surface-variant">
        Pronto subiremos fotos reales del parque: lagos, senderos, jardines y
        familias disfrutando del espacio. Mientras tanto, ven a conocerlo.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href="/atracciones"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-colors hover:bg-primary/90"
        >
          Ver atracciones
        </Link>
        <Link
          href="/como-llegar"
          className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-6 py-3 text-sm font-semibold text-primary shadow-sm transition-colors hover:bg-surface-container-low"
        >
          Cómo llegar
        </Link>
      </div>
    </div>
  );
}
