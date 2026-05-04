import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Shield } from "lucide-react";
import { activities } from "@/content/activities";
import { park } from "@/content/park";

export const metadata: Metadata = {
  title: "Actividades",
  description:
    "Qué hacer en el Parque La Queretana, contactos del parque y números de emergencia: 911, Cruz Roja, Bomberos y Protección Civil.",
};

export default function ActividadesPage() {
  return (
    <div className="mx-auto max-w-5xl px-margin-page pt-margin-page">
      <header className="mb-gutter flex flex-col gap-unit text-center md:text-left">
        <span className="label-caps text-on-surface-variant">
          Planea tu visita
        </span>
        <h1 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] text-primary sm:text-5xl">
          Actividades
        </h1>
        <p className="mx-auto max-w-xl text-base text-on-surface-variant md:mx-0">
          Ideas para aprovechar el parque tú solo, en pareja, con la familia o
          con tu mascota.
        </p>
      </header>

      <div className="grid gap-gutter sm:grid-cols-2">
        {activities.map((act, i) => (
          <article
            key={act.title}
            className="glass-panel flex flex-col gap-element-gap rounded-lg p-6 shadow-[0_30px_60px_-15px_rgba(45,90,39,0.08)]"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="label-caps text-on-surface-variant">
                {String(i + 1).padStart(2, "0")} · Actividad
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-fixed text-on-primary-fixed">
                <span className="h-2 w-2 rounded-full bg-secondary" />
              </span>
            </div>
            <h2 className="text-xl font-semibold tracking-tight text-on-surface">
              {act.title}
            </h2>
            <p className="text-sm leading-relaxed text-on-surface-variant">
              {act.description}
            </p>
            {act.tip ? (
              <div className="mt-1 rounded-md border border-secondary-container bg-secondary-container/40 p-3 text-sm text-on-secondary-container">
                <span className="font-semibold">Tip · </span>
                {act.tip}
              </div>
            ) : null}
            {act.poiId ? (
              <Link
                href={`/como-llegar?poi=${act.poiId}`}
                className="mt-2 inline-flex items-center justify-center gap-2 self-start rounded-full border border-primary bg-primary-fixed/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-primary transition-colors hover:bg-primary-fixed/60"
              >
                <MapPin className="h-3.5 w-3.5" />
                Ver en el mapa
              </Link>
            ) : null}
          </article>
        ))}
      </div>

      <section className="mt-16">
        <header className="mb-gutter flex flex-col gap-unit text-center md:text-left">
          <span className="label-caps text-on-surface-variant">
            Por si acaso
          </span>
          <h2 className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            Contactos y emergencias
          </h2>
          <p className="text-sm text-on-surface-variant">
            Toca un número para llamar directo desde tu celular.
          </p>
        </header>

        <div className="grid gap-gutter md:grid-cols-2">
          <div className="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-sm">
            <p className="label-caps mb-3 flex items-center gap-1.5 text-on-surface-variant">
              <Phone className="h-3.5 w-3.5" />
              Contactos del parque
            </p>
            <ul className="space-y-2">
              {park.contacts.map((c) => (
                <li key={c.label}>
                  <a
                    href={`tel:${c.tel}`}
                    className="flex items-center justify-between rounded-lg border border-outline-variant/40 bg-surface-container-low px-4 py-3 text-sm hover:bg-surface-container"
                  >
                    <span className="text-on-surface">{c.label}</span>
                    <span className="font-semibold text-primary">
                      {c.phone}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-5 shadow-sm">
            <p className="label-caps mb-3 flex items-center gap-1.5 text-destructive">
              <Shield className="h-3.5 w-3.5" />
              Emergencias
            </p>
            <ul className="space-y-2">
              {park.emergency.map((c) => (
                <li key={c.label}>
                  <a
                    href={`tel:${c.tel}`}
                    className="flex items-center justify-between rounded-lg border border-destructive/30 bg-white px-4 py-3 text-sm hover:bg-destructive/10"
                  >
                    <span className="text-on-surface">{c.label}</span>
                    <span className="font-semibold text-destructive">
                      {c.phone}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
