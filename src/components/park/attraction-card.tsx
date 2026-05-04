import Link from "next/link";
import { MapPin } from "lucide-react";
import type { Attraction } from "@/content/attractions";
import { AttractionIllustration } from "@/components/park/attraction-illustration";
import { cn } from "@/lib/utils";

export function AttractionCard({
  attraction,
  size = "md",
}: {
  attraction: Attraction;
  size?: "sm" | "md" | "lg";
}) {
  const ratio =
    size === "lg"
      ? "md:aspect-auto md:h-[500px] aspect-[4/3]"
      : size === "sm"
        ? "aspect-square"
        : "aspect-[4/3]";

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-lg border border-outline-variant/40 bg-surface-container-lowest shadow-md",
        ratio,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
      >
        <AttractionIllustration slug={attraction.slug} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-primary-fixed px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-on-primary-fixed shadow-sm">
        {attraction.category}
      </span>

      <Link
        href={`/como-llegar?poi=${attraction.slug}`}
        aria-label={`Ver ${attraction.name} en el mapa`}
        className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-primary shadow-md backdrop-blur transition-colors hover:bg-white"
      >
        <MapPin className="h-3.5 w-3.5" />
        Ver en mapa
      </Link>

      <div
        className={cn(
          "absolute inset-x-0 bottom-0 p-5 text-white",
          size === "lg" ? "p-8" : "p-5",
        )}
      >
        <h3
          className={cn(
            "font-semibold tracking-tight text-white",
            size === "lg" ? "text-3xl" : "text-xl",
          )}
        >
          {attraction.name}
        </h3>
        <p
          className={cn(
            "mt-1 max-w-md text-white/85",
            size === "lg" ? "line-clamp-2 text-base" : "line-clamp-2 text-sm",
          )}
        >
          {attraction.description}
        </p>
      </div>
    </article>
  );
}
