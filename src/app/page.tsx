import Link from "next/link";
import { Search } from "lucide-react";
import { AttractionCard } from "@/components/park/attraction-card";
import { attractions } from "@/content/attractions";
import { park } from "@/content/park";

const categories = ["Todo", "Naturaleza", "Familia", "Deporte", "Mascotas", "Servicios"] as const;

export default function Home() {
  const [hero, side1, side2, row2a, row2b, ...rest] = attractions;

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

        <div className="mt-gutter flex flex-col gap-element-gap">
          <div className="group relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-outline transition-colors group-focus-within:text-primary"
              strokeWidth={2}
            />
            <input
              type="text"
              placeholder="Busca senderos, lagos, juegos..."
              className="w-full rounded-full border border-outline-variant bg-surface-container-lowest py-4 pl-12 pr-4 text-on-surface placeholder:text-outline shadow-sm transition-all focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10"
            />
          </div>

          <div className="no-scrollbar flex gap-unit overflow-x-auto pb-2">
            {categories.map((cat, i) => (
              <button
                key={cat}
                type="button"
                className={
                  i === 0
                    ? "label-caps whitespace-nowrap rounded-full bg-primary px-6 py-2.5 text-primary-foreground shadow-md shadow-primary/20 transition-all active:scale-95"
                    : "label-caps whitespace-nowrap rounded-full border border-outline-variant bg-surface-container-lowest px-6 py-2.5 text-on-surface-variant shadow-sm transition-colors hover:bg-surface-container-low"
                }
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-gutter md:grid-cols-12">
        <div className="md:col-span-8">
          <AttractionCard attraction={hero} size="lg" />
        </div>
        <div className="flex flex-col gap-gutter md:col-span-4">
          <AttractionCard attraction={side1} size="sm" />
          <AttractionCard attraction={side2} size="sm" />
        </div>
        <div className="md:col-span-4">
          <AttractionCard attraction={row2a} size="sm" />
        </div>
        <div className="md:col-span-8">
          <AttractionCard attraction={row2b} />
        </div>
      </section>

      <section className="mt-12 grid gap-gutter sm:grid-cols-2 lg:grid-cols-3">
        {rest.slice(0, 6).map((a) => (
          <AttractionCard key={a.slug} attraction={a} />
        ))}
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
