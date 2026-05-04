import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galería",
  description:
    "Imágenes del Parque La Queretana: lagos, senderos, jardines y momentos en familia.",
};

const tones = [
  "from-[#2d5a27] via-[#3b6934] to-[#154212]",
  "from-[#016e21] via-[#0f7427] to-[#23501e]",
  "from-[#7edb7f] via-[#a1d494] to-[#016e21]",
  "from-[#bcf0ae] via-[#a1d494] to-[#3b6934]",
  "from-[#42493e] via-[#303c34] to-[#1a1c1c]",
  "from-[#99f899] via-[#7edb7f] to-[#016e21]",
];

type Tile = { span: string; ratio: string; tone: string; label: string };

const tiles: Tile[] = [
  { span: "md:col-span-8", ratio: "aspect-[16/9]", tone: tones[0], label: "Lagos al amanecer" },
  { span: "md:col-span-4", ratio: "aspect-square", tone: tones[2], label: "Jardín nativo" },
  { span: "md:col-span-4", ratio: "aspect-square", tone: tones[3], label: "Reloj de sol" },
  { span: "md:col-span-4", ratio: "aspect-square", tone: tones[1], label: "Ciclovía" },
  { span: "md:col-span-4", ratio: "aspect-square", tone: tones[5], label: "Picnic familiar" },
  { span: "md:col-span-6", ratio: "aspect-[4/3]", tone: tones[4], label: "Senderos" },
  { span: "md:col-span-6", ratio: "aspect-[4/3]", tone: tones[0], label: "Vivero municipal" },
];

export default function GaleriaPage() {
  return (
    <div className="mx-auto max-w-7xl px-margin-page pt-margin-page">
      <header className="mb-gutter flex flex-col gap-unit">
        <span className="label-caps text-on-surface-variant">Imágenes</span>
        <h1 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] text-primary sm:text-5xl">
          Galería
        </h1>
        <p className="max-w-xl text-base text-on-surface-variant">
          Próximamente: fotos reales del parque, sus lagos, jardines y la gente
          que lo disfruta cada día.{" "}
          <span className="label-caps rounded-full border border-outline-variant/40 bg-surface-container-low px-3 py-1 text-on-surface-variant">
            TODO · cargar set fotográfico oficial
          </span>
        </p>
      </header>

      <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
        {tiles.map((t, i) => (
          <article
            key={i}
            className={`group relative overflow-hidden rounded-lg border border-outline-variant/40 bg-surface-container-lowest shadow-md ${t.span} ${t.ratio}`}
          >
            <div
              aria-hidden
              className={`absolute inset-0 bg-gradient-to-br ${t.tone} transition-transform duration-700 group-hover:scale-105`}
            />
            <div
              aria-hidden
              className="absolute inset-0 opacity-30 mix-blend-overlay"
              style={{
                backgroundImage:
                  "radial-gradient(60% 50% at 30% 20%, rgba(255,255,255,0.5), transparent 60%)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-lg font-semibold text-white">{t.label}</h3>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
