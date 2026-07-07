import type { CSSProperties } from "react";

// Helpers de escenas ilustradas del prototipo (SC / HILL / SUN)
const SC = (sky: string): CSSProperties => ({
  position: "absolute",
  inset: "-5%",
  background: `linear-gradient(180deg,${sky})`,
  animation: "lqkb 16s ease-in-out infinite alternate",
  transformOrigin: "50% 70%",
});

const HILL = (
  side: "left" | "right",
  offset: string,
  w: string,
  h: string,
  bottom: string,
  color: string,
  op: number,
): CSSProperties => ({
  position: "absolute",
  [side]: offset,
  bottom,
  width: w,
  height: h,
  background: color,
  borderRadius: "55% 45% 0 0/100% 100% 0 0",
  opacity: op,
});

const SUN = (left: string, top: string, s: number, op: number): CSSProperties => ({
  position: "absolute",
  left,
  top,
  width: s,
  height: s,
  borderRadius: "50%",
  background: "#c2643f",
  opacity: op,
});

export type LandingImage = {
  src: string;
  width: number;
  height: number;
};

export type Activity = {
  name: string;
  tag: string;
  meta: string;
  img: LandingImage;
  scene: CSSProperties;
  shapes: readonly [CSSProperties, CSSProperties, CSSProperties, CSSProperties];
};

export const ACTIVITIES: readonly Activity[] = [
  {
    name: "Futgolf",
    tag: "Deporte",
    meta: "9 hoyos · 45–60 min · balones en préstamo",
    img: { src: "/assets/futgolf.jpg", width: 390, height: 347 },
    scene: SC("#eef2e0 0%,#e2ecc9 55%,#cfe3c0 55%,#b9d3a3 100%"),
    shapes: [
      SUN("76%", "12%", 24, 0.85),
      HILL("left", "-15%", "60%", "26%", "45%", "#4c8a5c", 0.6),
      { position: "absolute", left: "64%", bottom: "20%", width: 3, height: 54, background: "#22301f" },
      { position: "absolute", left: "28%", bottom: "14%", width: 15, height: 15, borderRadius: "50%", background: "#fdfbf4", boxShadow: "0 2px 4px rgba(0,0,0,.18)" },
    ],
  },
  {
    name: "Disc Golf",
    tag: "Deporte",
    meta: "21 hoyos · 3.8 km · favorito de la comunidad",
    img: { src: "/assets/disc-golf.jpg", width: 463, height: 711 },
    scene: SC("#eef1e4 0%,#e3e9d2 58%,#c9d8b4 58%,#b4c89e 100%"),
    shapes: [
      SUN("14%", "14%", 20, 0.8),
      { position: "absolute", left: "70%", bottom: "16%", width: 3, height: 60, background: "#22301f" },
      { position: "absolute", left: "70%", bottom: "calc(16% + 38px)", width: 26, height: 15, marginLeft: -11, background: "#5a6152", borderRadius: "0 0 9px 9px" },
      { position: "absolute", left: "28%", top: "38%", width: 27, height: 9, borderRadius: 999, background: "#f4f1e8", boxShadow: "0 2px 5px rgba(0,0,0,.18)", transform: "rotate(-13deg)" },
    ],
  },
  {
    name: "Lagos y remo",
    tag: "Naturaleza",
    meta: "Muelle mirador y el mejor atardecer",
    img: { src: "/assets/lagos.jpg", width: 800, height: 347 },
    scene: SC("#f6e3c8 0%,#eccfa6 46%,#aecfe8 46%,#94bcdc 100%"),
    shapes: [
      { position: "absolute", left: "46%", top: "46%", width: 34, height: 34, marginTop: -30, borderRadius: "50%", background: "#c2643f", opacity: 0.9 },
      HILL("right", "-14%", "52%", "16%", "54%", "#2f6b3f", 0.85),
      { position: "absolute", left: "8%", bottom: "22%", width: "38%", height: 8, background: "#8a5a3b", borderRadius: 4, transform: "rotate(4deg)", transformOrigin: "left" },
      { position: "absolute", left: "44%", bottom: "30%", width: "18%", height: 5, borderRadius: 999, background: "rgba(244,241,232,.5)" },
    ],
  },
  {
    name: "Ciclovía",
    tag: "Deporte",
    meta: "Circuito de 5 km · bici, patines y scooter",
    img: { src: "/assets/ciclovia.jpg", width: 390, height: 347 },
    scene: SC("#eef2e0 0%,#e4ecce 52%,#cfe0b8 52%,#b9cfa0 100%"),
    shapes: [
      SUN("80%", "10%", 20, 0.8),
      { position: "absolute", left: "-10%", bottom: "10%", width: "130%", height: 34, background: "#e9e2cf", transform: "rotate(-6deg)", borderRadius: 999 },
      { position: "absolute", left: "34%", bottom: "20%", width: 22, height: 22, borderRadius: "50%", border: "4px solid #22301f", boxSizing: "border-box" },
      { position: "absolute", left: "45%", bottom: "22%", width: 22, height: 22, borderRadius: "50%", border: "4px solid #22301f", boxSizing: "border-box" },
    ],
  },
  {
    name: "Senderos",
    tag: "Naturaleza",
    meta: "3 rutas de 1 a 4 km, por color y dificultad",
    img: { src: "/assets/senderos.jpg", width: 623, height: 347 },
    scene: SC("#edf1e2 0%,#dfe9cd 50%,#c6d9ae 50%,#b0c898 100%"),
    shapes: [
      SUN("16%", "12%", 22, 0.8),
      HILL("left", "-12%", "62%", "26%", "50%", "#4c8a5c", 0.75),
      HILL("right", "-14%", "60%", "32%", "50%", "#2f6b3f", 0.85),
      { position: "absolute", left: "14%", bottom: "14%", width: "68%", borderTop: "3px dashed rgba(90,97,82,.55)", transform: "rotate(-8deg)" },
    ],
  },
  {
    name: "Área Canina",
    tag: "Mascotas · 4.6★",
    meta: "2,000 m² sin correa, agilidad y bebederos",
    img: { src: "/assets/canina.jpg", width: 623, height: 347 },
    scene: SC("#f0f0e2 0%,#e6ead2 55%,#cfe0b8 55%,#bdd2a5 100%"),
    shapes: [
      SUN("74%", "12%", 20, 0.8),
      { position: "absolute", left: "12%", bottom: "26%", width: 4, height: 26, background: "#8a5a3b", boxShadow: "17px 0 0 #8a5a3b, 34px 0 0 #8a5a3b, 51px 0 0 #8a5a3b" },
      { position: "absolute", left: "11%", bottom: "calc(26% + 16px)", width: 62, height: 4, background: "#8a5a3b" },
      { position: "absolute", left: "62%", bottom: "15%", width: 16, height: 16, borderRadius: "50%", background: "#c2643f", boxShadow: "0 2px 4px rgba(0,0,0,.2)" },
    ],
  },
] as const;

export type Faq = {
  q: string;
  a: string;
};

export const FAQS: readonly Faq[] = [
  { q: "¿Cuánto cuesta entrar?", a: "Nada. La entrada es libre y gratuita todos los días, igual que el estacionamiento y todas las actividades, incluido el disc golf y el futgolf." },
  { q: "¿A qué hora abre y cierra?", a: "Todos los días del año de 7:00 a 20:00 h. El mejor atardecer se ve desde el muelle del lago, cerca del cierre." },
  { q: "¿Puedo llevar a mi perro?", a: "Sí, con correa en todo el parque. En el área canina de 2,000 m² puede ir sin correa; se pide cartilla de vacunación vigente." },
  { q: "¿Cómo llego sin auto?", a: "Aún no hay rutas de transporte público directas. Te recomendamos taxi o app de viaje; en bici hay biciestacionamiento gratuito en los accesos." },
  { q: "¿Hay dónde estacionarse?", a: "Sí, estacionamientos amplios y gratuitos con varios accesos señalizados, disponibles de 7:00 a 20:00 h." },
  { q: "¿Puedo hacer picnic o acampar?", a: "Sí. Hay 40 mesas con sombra y asadores designados, más zona de acampado. Las mesas se ocupan por orden de llegada." },
] as const;

export const MARQUEE_ITEMS: readonly string[] = [
  "Futgolf",
  "Disc Golf 21 hoyos",
  "Lagos y remo",
  "Ciclovía 5 km",
  "Área canina",
  "Senderos",
] as const;

export type Stat = {
  count: number;
  dec?: number;
  suf: string;
  label: string;
};

export const STATS: readonly Stat[] = [
  { count: 95, suf: " ha", label: "de áreas verdes" },
  { count: 21, suf: " hoyos", label: "de disc golf gratuito" },
  { count: 4.6, dec: 1, suf: "★", label: "área canina, según visitantes" },
  { count: 13, suf: " h", label: "abierto al día · 7:00–20:00" },
] as const;

export const HERO_IMG: LandingImage = { src: "/assets/picnic.jpg", width: 1400, height: 925 };
export const MAPA_IMG: LandingImage = { src: "/assets/aerea.jpg", width: 1400, height: 1071 };
export const IMPERDIBLE_IMGS = {
  lagos: { src: "/assets/lagos.jpg", width: 800, height: 347 },
  discGolf: { src: "/assets/disc-golf.jpg", width: 463, height: 711 },
  canina: { src: "/assets/canina.jpg", width: 623, height: 347 },
} as const;
