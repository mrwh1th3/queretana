"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { AttractionCard } from "@/components/park/attraction-card";
import type { Attraction, AttractionCategory } from "@/content/attractions";

type Filter = "Todo" | AttractionCategory;

const CATEGORIES: readonly Filter[] = [
  "Todo",
  "Naturaleza",
  "Familia",
  "Deporte",
  "Mascotas",
  "Servicios",
] as const;

const fold = (s: string) =>
  s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function HomeExplorer({
  attractions,
}: {
  attractions: readonly Attraction[];
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("Todo");

  const trimmed = query.trim();
  const isFiltering = trimmed.length > 0 || filter !== "Todo";

  const visible = useMemo(() => {
    const q = fold(trimmed);
    return attractions.filter((a) => {
      const byCat = filter === "Todo" || a.category === filter;
      const byText =
        q === "" || fold(a.name).includes(q) || fold(a.description).includes(q);
      return byCat && byText;
    });
  }, [attractions, filter, trimmed]);

  return (
    <>
      <div className="mt-gutter flex flex-col gap-element-gap">
        <div className="group relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-outline transition-colors group-focus-within:text-primary"
            strokeWidth={2}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Buscar atracciones"
            placeholder="Busca senderos, lagos, juegos..."
            className="w-full rounded-full border border-outline-variant bg-surface-container-lowest py-4 pl-12 pr-4 text-on-surface placeholder:text-outline shadow-sm transition-all focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10"
          />
        </div>

        <div className="no-scrollbar flex gap-unit overflow-x-auto pb-2">
          {CATEGORIES.map((cat) => {
            const active = cat === filter;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={active}
                className={
                  active
                    ? "label-caps whitespace-nowrap rounded-full bg-primary px-6 py-2.5 text-primary-foreground shadow-md shadow-primary/20 transition-all active:scale-95"
                    : "label-caps whitespace-nowrap rounded-full border border-outline-variant bg-surface-container-lowest px-6 py-2.5 text-on-surface-variant shadow-sm transition-colors hover:bg-surface-container-low"
                }
              >
                {cat.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-gutter">
        {visible.length === 0 ? (
          <p className="rounded-lg border border-dashed border-outline-variant bg-surface-container-low p-8 text-center text-sm text-on-surface-variant">
            No encontramos atracciones con esa búsqueda. Prueba con otra palabra
            o categoría.
          </p>
        ) : isFiltering ? (
          <section className="grid gap-gutter sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((a) => (
              <AttractionCard key={a.slug} attraction={a} />
            ))}
          </section>
        ) : (
          <Mosaic attractions={visible} />
        )}
      </div>
    </>
  );
}

function Mosaic({ attractions }: { attractions: readonly Attraction[] }) {
  if (attractions.length < 5) {
    return (
      <section className="grid gap-gutter sm:grid-cols-2 lg:grid-cols-3">
        {attractions.map((a) => (
          <AttractionCard key={a.slug} attraction={a} />
        ))}
      </section>
    );
  }

  const [hero, side1, side2, row2a, row2b, ...rest] = attractions;

  return (
    <>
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

      {rest.length > 0 && (
        <section className="mt-12 grid gap-gutter sm:grid-cols-2 lg:grid-cols-3">
          {rest.slice(0, 6).map((a) => (
            <AttractionCard key={a.slug} attraction={a} />
          ))}
        </section>
      )}
    </>
  );
}
