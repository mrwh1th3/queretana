import type { Metadata } from "next";
import { ReportForm } from "@/components/park/report-form";
import { CommunityFeed } from "@/components/park/community-feed";

export const metadata: Metadata = {
  title: "Reportar incidencia",
  description:
    "Reporta zonas dañadas, mantenimiento, limpieza o seguridad en el Parque La Queretana.",
};

export default function ReportarPage() {
  return (
    <div className="mx-auto max-w-2xl px-margin-page pt-margin-page">
      <header className="mb-gutter flex flex-col gap-unit text-center md:text-left">
        <span className="label-caps text-on-surface-variant">Comunidad</span>
        <h1 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] text-primary sm:text-5xl">
          Reportar incidencia
        </h1>
        <p className="mx-auto max-w-xl text-base text-on-surface-variant md:mx-0">
          Ayúdanos a mantener el parque en perfectas condiciones para todos.
          Comparte una foto y la ubicación.
        </p>
      </header>
      <ReportForm />
      <CommunityFeed />
    </div>
  );
}
