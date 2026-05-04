"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Hammer,
  MapPin,
  Shield,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  TriangleAlert,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  communityReports,
  type CommunityReport,
} from "@/content/community-reports";
import { cn } from "@/lib/utils";

type ReactionKey = keyof CommunityReport["reactions"];

const categoryMeta: Record<
  CommunityReport["category"],
  { label: string; Icon: LucideIcon; tone: string }
> = {
  rota: { label: "Zona rota", Icon: Hammer, tone: "bg-destructive/10 text-destructive" },
  mantenimiento: {
    label: "Mantenimiento",
    Icon: Wrench,
    tone: "bg-primary-fixed text-primary",
  },
  limpieza: {
    label: "Limpieza",
    Icon: Trash2,
    tone: "bg-secondary-container text-on-secondary-container",
  },
  seguridad: {
    label: "Seguridad",
    Icon: Shield,
    tone: "bg-surface-container-high text-on-surface",
  },
};

const reactionMeta: Record<
  ReactionKey,
  { label: string; Icon: LucideIcon; tone: string }
> = {
  like: { label: "Apoyo", Icon: ThumbsUp, tone: "text-primary" },
  dislike: { label: "No es tan urgente", Icon: ThumbsDown, tone: "text-on-surface-variant" },
  arreglado: { label: "Ya arreglado", Icon: CheckCircle2, tone: "text-secondary" },
  faltante: { label: "Sigue pendiente", Icon: TriangleAlert, tone: "text-destructive" },
};

type ReactState = Record<string, Partial<Record<ReactionKey, true>>>;

export function CommunityFeed() {
  const [counts, setCounts] = useState(() =>
    Object.fromEntries(
      communityReports.map((r) => [r.id, { ...r.reactions }]),
    ) as Record<string, CommunityReport["reactions"]>,
  );
  const [reacted, setReacted] = useState<ReactState>({});
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  const react = (id: string, key: ReactionKey, title: string) => {
    if (reacted[id]?.[key]) return;
    setCounts((prev) => ({
      ...prev,
      [id]: { ...prev[id], [key]: prev[id][key] + 1 },
    }));
    setReacted((prev) => ({ ...prev, [id]: { ...prev[id], [key]: true } }));
    setToast(`${reactionMeta[key].label} · "${title}"`);
  };

  return (
    <section className="mt-12">
      <header className="mb-gutter flex items-end justify-between gap-3">
        <div>
          <span className="label-caps text-on-surface-variant">
            La comunidad reporta
          </span>
          <h2 className="mt-1 text-2xl font-semibold text-on-surface">
            Alertas recientes
          </h2>
        </div>
        <span className="label-caps rounded-full bg-surface-container-low px-3 py-1 text-on-surface-variant">
          {communityReports.length} activos
        </span>
      </header>

      <ul className="space-y-3">
        {communityReports.map((r) => {
          const meta = categoryMeta[r.category];
          const Icon = meta.Icon;
          const c = counts[r.id];
          return (
            <li
              key={r.id}
              className="rounded-lg border border-outline-variant/40 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <span
                  className={cn(
                    "grid h-10 w-10 shrink-0 place-items-center rounded-full",
                    meta.tone,
                  )}
                >
                  <Icon className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="label-caps text-on-surface-variant/80">
                      {meta.label}
                    </span>
                    <span className="text-xs text-outline">·</span>
                    <span className="flex items-center gap-1 text-xs text-on-surface-variant">
                      <Clock className="h-3 w-3" />
                      {r.timeAgo}
                    </span>
                  </div>
                  <h3 className="mt-1 truncate text-base font-semibold text-on-surface">
                    {r.title}
                  </h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-on-surface-variant">
                    <MapPin className="h-3 w-3" />
                    {r.location} · {r.author}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2 border-t border-outline-variant/30 pt-3">
                {(Object.keys(reactionMeta) as ReactionKey[]).map((key) => {
                  const rmeta = reactionMeta[key];
                  const RIcon = rmeta.Icon;
                  const active = !!reacted[r.id]?.[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => react(r.id, key, r.title)}
                      aria-pressed={active}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all active:scale-95",
                        active
                          ? "border-primary bg-primary-fixed text-primary"
                          : "border-outline-variant/50 bg-surface-container-low text-on-surface-variant hover:border-primary/40 hover:text-primary",
                      )}
                    >
                      <RIcon className={cn("h-3.5 w-3.5", active ? "text-primary" : rmeta.tone)} />
                      <span>{rmeta.label}</span>
                      <span className="tabular-nums">{c[key]}</span>
                    </button>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ul>

      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 sm:bottom-8"
      >
        {toast ? (
          <div className="glass-panel pointer-events-auto max-w-sm animate-in fade-in slide-in-from-bottom-4 rounded-full border border-primary/30 bg-white px-4 py-2.5 text-sm font-medium text-on-surface shadow-lg">
            {toast}
          </div>
        ) : null}
      </div>
    </section>
  );
}
