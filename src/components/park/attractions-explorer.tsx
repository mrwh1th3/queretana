"use client";

import { useMemo, useState } from "react";
import {
  AttractionCard,
} from "@/components/park/attraction-card";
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

export function AttractionsExplorer({
  attractions,
}: {
  attractions: readonly Attraction[];
}) {
  const [filter, setFilter] = useState<Filter>("Todo");

  const visible = useMemo(
    () =>
      filter === "Todo"
        ? attractions
        : attractions.filter((a) => a.category === filter),
    [attractions, filter],
  );

  return (
    <>
      <div className="no-scrollbar mb-8 flex gap-unit overflow-x-auto pb-2">
        {CATEGORIES.map((cat) => {
          const active = cat === filter;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={
                active
                  ? "label-caps whitespace-nowrap rounded-full bg-primary px-6 py-2.5 text-primary-foreground shadow-md shadow-primary/20"
                  : "label-caps whitespace-nowrap rounded-full border border-outline-variant bg-surface-container-lowest px-6 py-2.5 text-on-surface-variant shadow-sm hover:bg-surface-container-low"
              }
            >
              {cat.toUpperCase()}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-lg border border-dashed border-outline-variant bg-surface-container-low p-8 text-center text-sm text-on-surface-variant">
          No hay atracciones en esta categoría todavía.
        </p>
      ) : (
        <div className="grid gap-gutter sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((a) => (
            <AttractionCard key={a.slug} attraction={a} />
          ))}
        </div>
      )}
    </>
  );
}
