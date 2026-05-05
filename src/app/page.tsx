import Link from "next/link";
import { HomeExplorer } from "@/components/park/home-explorer";
import { attractions } from "@/content/attractions";
import { park } from "@/content/park";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-margin-page pt-margin-page">
      <section className="mb-gutter">
        <div className="flex flex-col gap-unit">
          <span className="label-caps text-on-surface-variant">
            Parque · {park.area}
          </span>
          <h1 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] text-primary sm:text-5xl">
            Explora
          </h1>
          <p className="max-w-xl text-base text-on-surface-variant">
            Descubre la vida vibrante que florece dentro del santuario urbano de
            Querétaro. {park.shortDescription}
          </p>
        </div>

        <HomeExplorer attractions={attractions} />
      </section>

      <div className="mt-12 flex justify-center">
        <Link
          href="/atracciones"
          className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-6 py-3 text-sm font-semibold text-primary shadow-sm transition-colors hover:bg-surface-container-low"
        >
          Ver todas las atracciones →
        </Link>
      </div>
    </div>
  );
}
