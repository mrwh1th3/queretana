"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import {
  Baby,
  Bike,
  Coffee,
  DoorOpen,
  Eye,
  Flower2,
  Footprints,
  Locate,
  Minus,
  Music,
  Navigation,
  ParkingCircle,
  PawPrint,
  Plus,
  Shuffle,
  Sprout,
  SunMedium,
  Tent,
  Theater,
  Toilet,
  Trophy,
  UtensilsCrossed,
  Waves,
  X,
  type LucideIcon,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { pois, poiCategoryColor, type Poi } from "@/content/poi";
import { cn } from "@/lib/utils";

const VIEW = 1000;
const MIN_SCALE = 0.6;
const MAX_SCALE = 4;

// El parque ocupa ~95.5 ha; aprox. 1.3 km × 0.8 km. 1000 unidades viewBox ≈ 1100 m promedio.
const METERS_PER_UNIT = 1.1;
const TORTUOSITY = 1.25;
const WALK_KMH = 4.5;
const BIKE_KMH = 14;

const STITCH_BASE_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC7Fs3XjibPO03wjDdOSk0_pDHmYO-ehbwUpBLZpiM_cfFHqV7koMYwdtyI0wKG6hD4LFaoZrq7kYpVE10eA1BR9ItMGpylBgMH6CbreM4lfE9TIKR3BHPdKEKIZyyKSf9E7E_B3J3e-Ec5dHXN0rQBCTJcYJLh6xIYnZJbwtQXtDzsaZwnqsbgzP4qttJZ589q-9WjRKpIDYNM5i_4SrXv3CNKCcCqRJUe5PlBgECHdCs2vGxnG3y3Ez3DWLOEACcLFKl0zY9AbUMp";

type Pt = { x: number; y: number };

const POI_POS: Record<string, Pt> = {
  "acceso-principal": { x: 190, y: 870 },
  estacionamiento: { x: 110, y: 870 },
  lagos: { x: 520, y: 360 },
  ciclovia: { x: 730, y: 820 },
  senderos: { x: 310, y: 220 },
  "parque-perros": { x: 860, y: 280 },
  laberinto: { x: 475, y: 560 },
  hamacas: { x: 675, y: 600 },
  picnic: { x: 240, y: 700 },
  "juegos-infantiles": { x: 350, y: 820 },
  futgolf: { x: 825, y: 600 },
  "prado-deportivo": { x: 750, y: 320 },
  "reloj-de-sol": { x: 340, y: 460 },
  "jardin-nativo": { x: 200, y: 480 },
  "bosque-musical": { x: 450, y: 220 },
  "pradera-cultural": { x: 625, y: 230 },
  mirador: { x: 590, y: 290 },
  vivero: { x: 145, y: 280 },
  cafeteria: { x: 250, y: 830 },
  sanitarios: { x: 475, y: 700 },
};

const POI_ICON: Record<string, LucideIcon> = {
  "acceso-principal": DoorOpen,
  estacionamiento: ParkingCircle,
  lagos: Waves,
  ciclovia: Bike,
  senderos: Footprints,
  "parque-perros": PawPrint,
  laberinto: Shuffle,
  hamacas: Tent,
  picnic: UtensilsCrossed,
  "juegos-infantiles": Baby,
  futgolf: Trophy,
  "prado-deportivo": Trophy,
  "reloj-de-sol": SunMedium,
  "jardin-nativo": Flower2,
  "bosque-musical": Music,
  "pradera-cultural": Theater,
  mirador: Eye,
  vivero: Sprout,
  cafeteria: Coffee,
  sanitarios: Toilet,
};

const TRAIL_DASH =
  "M 200 520 Q 320 360 460 520 T 720 440 T 860 600";
const TRAIL_SOFT =
  "M 240 780 C 320 720 460 800 580 680 S 780 500 820 320";

const PARK_SHAPE =
  "M 120 220 C 200 130 340 100 480 115 C 620 95 760 140 860 230 C 930 320 950 440 920 560 C 940 680 870 810 750 870 C 620 920 460 925 330 880 C 200 845 100 750 80 610 C 60 470 80 320 120 220 Z";

const PARK_BBOX = { minX: 60, minY: 95, maxX: 950, maxY: 925 };

const PARK_CENTER: Pt = {
  x: (PARK_BBOX.minX + PARK_BBOX.maxX) / 2,
  y: (PARK_BBOX.minY + PARK_BBOX.maxY) / 2,
};

const TOP_INSET = 110;
const BOTTOM_INSET = 200;

function clamp(v: number, lo: number, hi: number) {
  return Math.min(Math.max(v, lo), hi);
}

function clampPan(
  tx: number,
  ty: number,
  s: number,
  w: number,
  h: number,
): { tx: number; ty: number } {
  const pw = (PARK_BBOX.maxX - PARK_BBOX.minX) * s;
  const ph = (PARK_BBOX.maxY - PARK_BBOX.minY) * s;
  let nx = tx;
  let ny = ty;
  if (pw >= w) {
    nx = clamp(tx, w - PARK_BBOX.maxX * s, -PARK_BBOX.minX * s);
  } else {
    nx = (w - (PARK_BBOX.maxX + PARK_BBOX.minX) * s) / 2;
  }
  if (ph >= h) {
    ny = clamp(ty, h - PARK_BBOX.maxY * s, -PARK_BBOX.minY * s);
  } else {
    ny = (h - (PARK_BBOX.maxY + PARK_BBOX.minY) * s) / 2;
  }
  return { tx: nx, ty: ny };
}

function formatMin(min: number) {
  if (min < 1) return "<1 min";
  if (min < 60) return `${Math.round(min)} min`;
  const h = Math.floor(min / 60);
  const m = Math.round(min - h * 60);
  return `${h} h ${m} min`;
}

function formatDistance(m: number) {
  if (m < 1000) return `${Math.round(m / 10) * 10} m`;
  return `${(m / 1000).toFixed(1)} km`;
}

export function ParkMap() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [minScale, setMinScale] = useState(MIN_SCALE);
  const [tx, setTx] = useState(0);
  const [ty, setTy] = useState(0);
  const [selected, setSelected] = useState<Poi | null>(null);
  const [expandedPinId, setExpandedPinId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"Todo" | Poi["category"]>("Todo");
  const [userPos, setUserPos] = useState<Pt>(PARK_CENTER);
  const userPosRef = useRef(userPos);
  useEffect(() => {
    userPosRef.current = userPos;
  }, [userPos]);
  const [placingMode, setPlacingMode] = useState(false);
  const [routeOnly, setRouteOnly] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{
    id: number;
    startX: number;
    startY: number;
    baseTx: number;
    baseTy: number;
    moved: boolean;
  } | null>(null);

  const fitToRoute = useCallback((a: Pt, b: Pt) => {
    const el = wrapRef.current;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    const usableH = Math.max(height - TOP_INSET - BOTTOM_INSET, 200);
    const padX = 60;
    const minX = Math.min(a.x, b.x);
    const maxX = Math.max(a.x, b.x);
    const minY = Math.min(a.y, b.y);
    const maxY = Math.max(a.y, b.y);
    const w = Math.max(maxX - minX, 1);
    const h = Math.max(maxY - minY, 1);
    const pw = PARK_BBOX.maxX - PARK_BBOX.minX;
    const ph = PARK_BBOX.maxY - PARK_BBOX.minY;
    const baseFit = Math.max(width / pw, usableH / ph);
    const sx = (width - padX * 2) / w;
    const sy = (usableH - 40) / h;
    const s = clamp(Math.min(sx, sy), baseFit, MAX_SCALE);
    setScale(s);
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    const screenCy = TOP_INSET + usableH / 2;
    const c = clampPan(width / 2 - cx * s, screenCy - cy * s, s, width, height);
    setTx(c.tx);
    setTy(c.ty);
  }, []);

  const center = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    const pw = PARK_BBOX.maxX - PARK_BBOX.minX;
    const ph = PARK_BBOX.maxY - PARK_BBOX.minY;
    const usableH = Math.max(height - TOP_INSET - BOTTOM_INSET, 200);
    const fit = Math.max(width / pw, usableH / ph);
    const s = clamp(fit * 1.6, fit, MAX_SCALE);
    setMinScale(fit);
    setScale(s);
    const u = userPosRef.current;
    const screenCy = TOP_INSET + usableH / 2;
    const c = clampPan(
      width / 2 - u.x * s,
      screenCy - u.y * s,
      s,
      width,
      height,
    );
    setTx(c.tx);
    setTy(c.ty);
  }, []);

  useEffect(() => {
    center();
    const onResize = () => center();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [center]);

  const searchParams = useSearchParams();
  const poiParam = searchParams.get("poi");

  useEffect(() => {
    if (!poiParam) return;
    const pos = POI_POS[poiParam];
    const poi = pois.find((p) => p.id === poiParam);
    if (!pos || !poi) return;
    const el = wrapRef.current;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    const pw = PARK_BBOX.maxX - PARK_BBOX.minX;
    const ph = PARK_BBOX.maxY - PARK_BBOX.minY;
    const usableH = Math.max(height - TOP_INSET - BOTTOM_INSET, 200);
    const fit = Math.max(width / pw, usableH / ph);
    const s = clamp(fit * 2.4, fit, MAX_SCALE);
    setScale(s);
    const screenCy = TOP_INSET + usableH / 2;
    const c = clampPan(width / 2 - pos.x * s, screenCy - pos.y * s, s, width, height);
    setTx(c.tx);
    setTy(c.ty);
    setExpandedPinId(poi.id);
    setSelected(poi);
    setRouteOnly(false);
  }, [poiParam]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
      setScale((s) => {
        const next = clamp(s * factor, minScale, MAX_SCALE);
        const k = next / s;
        setTx((t) => {
          const ntx = mx - (mx - t) * k;
          return clampPan(ntx, 0, next, rect.width, rect.height).tx;
        });
        setTy((t) => {
          const nty = my - (my - t) * k;
          return clampPan(0, nty, next, rect.width, rect.height).ty;
        });
        return next;
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [minScale]);

  const applyClampedPan = useCallback(
    (nextTx: number, nextTy: number, nextScale: number) => {
      const el = wrapRef.current;
      if (!el) {
        setTx(nextTx);
        setTy(nextTy);
        return;
      }
      const { width, height } = el.getBoundingClientRect();
      const c = clampPan(nextTx, nextTy, nextScale, width, height);
      setTx(c.tx);
      setTy(c.ty);
    },
    [],
  );

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    dragRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      baseTx: tx,
      baseTy: ty,
      moved: false,
    };
    setDragging(true);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (Math.abs(dx) + Math.abs(dy) > 4) d.moved = true;
    applyClampedPan(d.baseTx + dx, d.baseTy + dy, scale);
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (d?.id === e.pointerId) {
      if (placingMode && !d.moved && wrapRef.current) {
        const rect = wrapRef.current.getBoundingClientRect();
        const sx = e.clientX - rect.left;
        const sy = e.clientY - rect.top;
        const wx = clamp((sx - tx) / scale, 30, VIEW - 30);
        const wy = clamp((sy - ty) / scale, 30, VIEW - 30);
        setUserPos({ x: wx, y: wy });
        setPlacingMode(false);
      } else if (!d.moved) {
        setExpandedPinId(null);
        setSelected(null);
      }
      dragRef.current = null;
      setDragging(false);
    }
  };

  const zoom = (factor: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    const cx = width / 2;
    const cy = height / 2;
    setScale((s) => {
      const next = clamp(s * factor, minScale, MAX_SCALE);
      const k = next / s;
      setTx((t) => {
        const ntx = cx - (cx - t) * k;
        return clampPan(ntx, 0, next, width, height).tx;
      });
      setTy((t) => {
        const nty = cy - (cy - t) * k;
        return clampPan(0, nty, next, width, height).ty;
      });
      return next;
    });
  };

  const showLabels = scale >= 0.85;

  const route = useMemo(() => {
    if (!selected) return null;
    const target = POI_POS[selected.id];
    if (!target) return null;
    const dx = target.x - userPos.x;
    const dy = target.y - userPos.y;
    const distUnits = Math.hypot(dx, dy);
    const meters = Math.max(20, distUnits * METERS_PER_UNIT * TORTUOSITY);
    const walkMin = meters / ((WALK_KMH * 1000) / 60);
    const bikeMin = meters / ((BIKE_KMH * 1000) / 60);
    const mid: Pt = {
      x: (userPos.x + target.x) / 2,
      y: (userPos.y + target.y) / 2,
    };
    const len = Math.max(distUnits, 1);
    const nx = -dy / len;
    const ny = dx / len;
    const curve = Math.min(distUnits * 0.18, 80);
    const ctrl: Pt = {
      x: mid.x + nx * curve,
      y: mid.y + ny * curve,
    };
    const path = `M ${userPos.x} ${userPos.y} Q ${ctrl.x} ${ctrl.y} ${target.x} ${target.y}`;
    return { target, meters, walkMin, bikeMin, mid, path };
  }, [selected, userPos]);

  return (
    <div
      ref={wrapRef}
      className="relative h-full w-full touch-none select-none overflow-hidden"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={{
        cursor: placingMode
          ? "crosshair"
          : dragging
            ? "grabbing"
            : "grab",
        backgroundColor: "#f3f7ee",
        backgroundImage:
          "radial-gradient(circle at 20% 10%, rgba(188,240,174,0.35), transparent 55%), radial-gradient(circle at 90% 80%, rgba(161,212,148,0.25), transparent 60%)",
      }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{
          width: VIEW,
          height: VIEW,
          transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`,
          willChange: "transform",
        }}
      >
        <svg
          width={VIEW}
          height={VIEW}
          viewBox={`0 0 ${VIEW} ${VIEW}`}
          className="absolute inset-0 block"
          aria-label="Mapa del Parque La Queretana"
        >
          <defs>
            <radialGradient id="lake" cx="35%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#cfe6ea" />
              <stop offset="100%" stopColor="#9ec5cb" />
            </radialGradient>
            <clipPath id="parkClip">
              <path d={PARK_SHAPE} />
            </clipPath>
          </defs>

          <path
            d={PARK_SHAPE}
            fill="#eef6e6"
            stroke="#2d5a27"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <g clipPath="url(#parkClip)">
            <image
              href={STITCH_BASE_IMG}
              x="0"
              y="0"
              width={VIEW}
              height={VIEW}
              preserveAspectRatio="xMidYMid slice"
              style={{
                filter: "grayscale(1) contrast(0.7) brightness(1.45)",
                opacity: 0.18,
              }}
            />
            <path
              d={TRAIL_DASH}
              fill="none"
              stroke="#2d5a27"
              strokeWidth="4"
              strokeDasharray="8 6"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d={TRAIL_SOFT}
              fill="none"
              stroke="#2d5a27"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.4"
            />
          </g>

          {route ? (
            <g>
              <path
                d={route.path}
                fill="none"
                stroke="#ffffff"
                strokeWidth="12"
                strokeLinecap="round"
                opacity="0.95"
              />
              <path
                d={route.path}
                fill="none"
                stroke="#154212"
                strokeWidth="6"
                strokeLinecap="round"
                opacity="0.95"
              />
              <path
                d={route.path}
                fill="none"
                stroke="#bcf0ae"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="2 10"
                style={{ animation: "drift 3s linear infinite" }}
              />
              <circle cx={route.target.x} cy={route.target.y} r="9" fill="#154212" />
              <circle cx={route.target.x} cy={route.target.y} r="4" fill="#ffffff" />
            </g>
          ) : null}
        </svg>

        {pois
          .filter((p) => filter === "Todo" || p.category === filter)
          .map((p) => {
            const pos = POI_POS[p.id];
            if (!pos) return null;
            const Icon = POI_ICON[p.id] ?? Sprout;
            const tone = poiCategoryColor[p.category];
            const isExpanded = expandedPinId === p.id;
            const isActive = selected?.id === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  if (dragRef.current?.moved) return;
                  if (!isExpanded) {
                    setExpandedPinId(p.id);
                    setSelected(null);
                    setRouteOnly(false);
                  } else if (!isActive) {
                    setSelected(p);
                    setRouteOnly(false);
                  } else {
                    setSelected(null);
                    setExpandedPinId(null);
                    setRouteOnly(false);
                  }
                }}
                aria-label={p.name}
                aria-expanded={isExpanded}
                className={cn(
                  "absolute flex items-center gap-1.5 rounded-full border border-outline-variant/50 bg-white/90 shadow-lg backdrop-blur-md hover:scale-105 active:scale-95",
                  isExpanded ? "z-20 p-1" : "z-10 p-0.5",
                )}
                style={{
                  left: pos.x,
                  top: pos.y,
                  transform: `translate(-50%, -50%) scale(${1 / scale})`,
                  transformOrigin: "center",
                  outline: isActive ? "2px solid var(--primary)" : "none",
                  outlineOffset: "2px",
                }}
              >
                <span
                  className={cn(
                    "grid place-items-center rounded-full",
                    tone.bg,
                    tone.fg,
                    isExpanded ? "h-7 w-7" : "h-6 w-6",
                  )}
                >
                  <Icon
                    className={isExpanded ? "h-4 w-4" : "h-3.5 w-3.5"}
                    strokeWidth={2.4}
                  />
                </span>
                {isExpanded ? (
                  <span className="pr-2.5 text-[13px] font-medium text-on-surface">
                    {p.name}
                  </span>
                ) : null}
              </button>
            );
          })}

        <div
          aria-label="Tu ubicación actual"
          className="pointer-events-none absolute z-20"
          style={{
            left: userPos.x,
            top: userPos.y,
            transform: `translate(-50%, -50%) scale(${1 / scale})`,
            transformOrigin: "center",
          }}
        >
          <div className="relative grid place-items-center">
            <span className="absolute h-12 w-12 animate-ping rounded-full bg-primary/30" />
            <span className="absolute h-7 w-7 rounded-full bg-primary/70" />
            <span className="relative grid h-5 w-5 place-items-center rounded-full border-[3px] border-white bg-primary shadow-lg" />
          </div>
          {showLabels ? (
            <div className="mt-1 flex justify-center">
              <span className="rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-primary-foreground shadow-md">
                Tú estás aquí
              </span>
            </div>
          ) : null}
        </div>
      </div>

      {/* Controles derecha */}
      <div className="absolute right-4 top-24 z-30 flex flex-col gap-2 sm:top-20">
        <button
          type="button"
          onClick={() => zoom(1.25)}
          aria-label="Acercar"
          className="glass-panel grid h-11 w-11 place-items-center rounded-full text-on-surface shadow-lg active:scale-95"
        >
          <Plus className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => zoom(1 / 1.25)}
          aria-label="Alejar"
          className="glass-panel grid h-11 w-11 place-items-center rounded-full text-on-surface shadow-lg active:scale-95"
        >
          <Minus className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={center}
          aria-label="Centrar mapa"
          className="glass-panel grid h-11 w-11 place-items-center rounded-full text-on-surface shadow-lg active:scale-95"
        >
          <Locate className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => setPlacingMode((v) => !v)}
          aria-label="Marcar mi ubicación"
          aria-pressed={placingMode}
          className={cn(
            "grid h-11 w-11 place-items-center rounded-full shadow-lg transition-all active:scale-95",
            placingMode
              ? "bg-primary text-primary-foreground"
              : "glass-panel text-on-surface",
          )}
        >
          <Navigation className="h-5 w-5" />
        </button>
      </div>

      {placingMode ? (
        <div className="pointer-events-none absolute left-1/2 top-20 z-30 -translate-x-1/2">
          <div className="glass-panel rounded-full px-4 py-2 text-xs font-medium text-on-surface shadow">
            Toca el mapa para marcar tu ubicación
          </div>
        </div>
      ) : null}

      {/* Chip flotante con ruta visible y botón para reabrir el detalle */}
      {selected && route && routeOnly ? (
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="absolute bottom-40 left-1/2 z-30 w-[92%] max-w-md -translate-x-1/2 md:bottom-24"
        >
          <div className="glass-panel flex items-center gap-3 rounded-full px-4 py-2.5 shadow-xl">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
              <Navigation className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="label-caps text-on-surface-variant/80">Ruta hacia</p>
              <p className="truncate text-sm font-semibold text-on-surface">
                {selected.name} · {formatDistance(route.meters)} ·{" "}
                {formatMin(route.walkMin)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRouteOnly(false)}
              aria-label="Ver detalles"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}

      {/* Tarjeta de detalle con ETA */}
      {selected && route && !routeOnly ? (
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="absolute left-1/2 top-1/2 z-30 w-[340px] max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 sm:left-auto sm:top-1/2 sm:right-4 sm:translate-x-0"
        >
          <div className="rounded-lg border border-outline-variant/50 bg-white p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="label-caps text-on-surface-variant/80">
                  {selected.category}
                </p>
                <h3 className="mt-0.5 truncate text-lg font-semibold text-on-surface">
                  {selected.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Cerrar"
                className="grid h-8 w-8 place-items-center rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
              {selected.description}
            </p>

            <div className="mt-4 rounded-lg border border-outline-variant/40 bg-surface-container-low p-3">
              <div className="flex items-center justify-between">
                <span className="label-caps text-on-surface-variant">
                  Desde tu ubicación
                </span>
                <span className="text-sm font-semibold text-primary">
                  {formatDistance(route.meters)}
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 rounded-md bg-white p-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-fixed text-on-primary-fixed">
                    <Footprints className="h-4 w-4" strokeWidth={2.4} />
                  </span>
                  <div>
                    <p className="label-caps text-on-surface-variant/70">
                      A pie
                    </p>
                    <p className="text-sm font-semibold text-on-surface">
                      {formatMin(route.walkMin)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-md bg-white p-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-secondary-container text-on-secondary-container">
                    <Bike className="h-4 w-4" strokeWidth={2.4} />
                  </span>
                  <div>
                    <p className="label-caps text-on-surface-variant/70">
                      En bici
                    </p>
                    <p className="text-sm font-semibold text-on-surface">
                      {formatMin(route.bikeMin)}
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-[auto_1fr] gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelected(null);
                    setExpandedPinId(null);
                    setPlacingMode(true);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-3 py-2 text-xs font-semibold text-primary hover:bg-surface-container"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Cambiar ubicación
                </button>
                <button
                  type="button"
                  onClick={() => {
                    fitToRoute(userPos, route.target);
                    setRouteOnly(true);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-primary-foreground shadow-md shadow-primary/25 hover:bg-primary/90"
                >
                  IR
                  <Navigation className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <div className="absolute bottom-24 left-1/2 z-30 w-[92%] max-w-2xl -translate-x-1/2 md:bottom-6">
        <div className="no-scrollbar glass-panel flex gap-1 overflow-x-auto rounded-full p-1 shadow-xl">
          {(
            [
              "Todo",
              "Acceso",
              "Naturaleza",
              "Familia",
              "Deporte",
              "Mascotas",
              "Servicios",
            ] as const
          ).map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={cn(
                  "label-caps shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 transition-colors",
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-on-surface-variant hover:bg-surface-container-low",
                )}
              >
                {cat.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
