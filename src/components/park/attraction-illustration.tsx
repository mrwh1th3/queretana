import { cn } from "@/lib/utils";

type Props = {
  slug: string;
  className?: string;
};

const SKY = "#bcf0ae";
const SKY_DEEP = "#a1d494";
const GRASS = "#2d5a27";
const GRASS_DARK = "#154212";
const TRUNK = "#5a3a1f";
const SUN = "#ffd66e";
const WATER = "#9ec5cb";
const WATER_DEEP = "#6fa6ad";
const STONE = "#cdd3c5";
const ACCENT = "#ffffff";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 200 150"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 h-full w-full"
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="bg-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={SKY} />
          <stop offset="100%" stopColor={SKY_DEEP} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="200" height="150" fill="url(#bg-sky)" />
      <circle cx="160" cy="32" r="14" fill={SUN} className="anim-pulse-soft" />
      <ellipse cx="0" cy="150" rx="220" ry="55" fill={GRASS} opacity="0.55" />
      <ellipse cx="200" cy="150" rx="220" ry="40" fill={GRASS_DARK} opacity="0.6" />
      {children}
    </svg>
  );
}

function Tree({ x, y, scale = 1, delay = 0 }: { x: number; y: number; scale?: number; delay?: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      className="anim-sway"
      style={{ animationDelay: `${delay}s` }}
    >
      <rect x="-3" y="0" width="6" height="18" fill={TRUNK} rx="1" />
      <circle cx="0" cy="-2" r="14" fill={GRASS} />
      <circle cx="-7" cy="-8" r="9" fill={GRASS_DARK} opacity="0.85" />
      <circle cx="7" cy="-9" r="9" fill={GRASS_DARK} opacity="0.85" />
    </g>
  );
}

function Senderos() {
  return (
    <Frame>
      <Tree x={32} y={108} scale={1.1} />
      <Tree x={170} y={112} scale={0.9} delay={0.6} />
      <Tree x={62} y={118} scale={0.8} delay={1.2} />
      <path
        d="M -10 150 Q 60 110 100 120 T 220 100"
        fill="none"
        stroke={STONE}
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M -10 150 Q 60 110 100 120 T 220 100"
        fill="none"
        stroke={ACCENT}
        strokeWidth="2"
        strokeDasharray="6 8"
        strokeLinecap="round"
        className="anim-drift"
      />
      <g className="anim-bob" style={{ transformOrigin: "100px 110px" }}>
        <circle cx="100" cy="108" r="4" fill={GRASS_DARK} />
        <rect x="98" y="108" width="4" height="9" fill={GRASS_DARK} rx="1" />
      </g>
    </Frame>
  );
}

function Ciclovia() {
  return (
    <Frame>
      <Tree x={28} y={110} delay={0.3} />
      <Tree x={172} y={114} delay={0.9} />
      <rect x="-10" y="118" width="220" height="18" fill={GRASS_DARK} />
      <line x1="-10" y1="127" x2="220" y2="127" stroke={ACCENT} strokeWidth="1.5" strokeDasharray="10 8" />
      <g className="anim-roll" style={{ transformOrigin: "100px 115px" }}>
        <circle cx="88" cy="120" r="7" fill="none" stroke={GRASS_DARK} strokeWidth="2.5" />
        <circle cx="112" cy="120" r="7" fill="none" stroke={GRASS_DARK} strokeWidth="2.5" />
        <path d="M88 120 L100 105 L112 120" stroke="#016e21" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M100 105 L104 96" stroke="#016e21" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="104" cy="93" r="3.5" fill={GRASS_DARK} />
      </g>
    </Frame>
  );
}

function Lagos() {
  return (
    <Frame>
      <Tree x={26} y={108} scale={0.9} />
      <Tree x={176} y={110} scale={0.85} delay={0.5} />
      <ellipse cx="100" cy="120" rx="92" ry="22" fill={WATER_DEEP} />
      <ellipse cx="100" cy="118" rx="80" ry="16" fill={WATER} />
      <g className="anim-ripple" style={{ transformOrigin: "70px 118px" }}>
        <circle cx="70" cy="118" r="6" fill="none" stroke={ACCENT} strokeWidth="1.5" opacity="0.8" />
      </g>
      <g className="anim-ripple" style={{ transformOrigin: "130px 122px", animationDelay: "1.2s" }}>
        <circle cx="130" cy="122" r="6" fill="none" stroke={ACCENT} strokeWidth="1.5" opacity="0.8" />
      </g>
      <g className="anim-bob" style={{ transformOrigin: "100px 112px" }}>
        <ellipse cx="100" cy="116" rx="12" ry="3" fill={GRASS_DARK} />
        <path d="M88 116 L100 108 L112 116" fill="#7a4a25" />
      </g>
    </Frame>
  );
}

function Futgolf() {
  return (
    <Frame>
      <Tree x={28} y={108} delay={0.4} />
      <Tree x={170} y={112} scale={0.9} delay={1} />
      <ellipse cx="120" cy="124" rx="60" ry="14" fill={GRASS_DARK} opacity="0.6" />
      <g style={{ transformOrigin: "150px 90px" }} className="anim-sway">
        <rect x="149" y="78" width="2" height="40" fill={TRUNK} />
        <path d="M150 78 L168 82 L150 88 Z" fill="#ba1a1a" />
      </g>
      <g className="anim-bob" style={{ transformOrigin: "78px 118px" }}>
        <circle cx="78" cy="118" r="9" fill={ACCENT} stroke={GRASS_DARK} strokeWidth="1.5" />
        <path d="M78 110 L82 115 L80 121 L74 121 L72 115 Z" fill={GRASS_DARK} />
      </g>
    </Frame>
  );
}

function ParquePerros() {
  return (
    <Frame>
      <Tree x={30} y={110} delay={0.2} />
      <Tree x={170} y={112} delay={1} />
      <g style={{ transformOrigin: "100px 120px" }} className="anim-bob">
        <ellipse cx="100" cy="124" rx="22" ry="9" fill={GRASS_DARK} />
        <circle cx="118" cy="116" r="9" fill={GRASS_DARK} />
        <circle cx="121" cy="113" r="1.6" fill={ACCENT} />
        <path d="M114 109 L112 102 L118 107 Z" fill={GRASS_DARK} />
        <path d="M124 109 L126 102 L120 107 Z" fill={GRASS_DARK} />
        <rect x="84" y="124" width="3" height="8" fill={GRASS_DARK} />
        <rect x="92" y="124" width="3" height="8" fill={GRASS_DARK} />
        <rect x="106" y="124" width="3" height="8" fill={GRASS_DARK} />
        <rect x="114" y="124" width="3" height="8" fill={GRASS_DARK} />
        <g className="anim-wag" style={{ transformOrigin: "82px 118px" }}>
          <path d="M82 118 Q72 110 70 118" stroke={GRASS_DARK} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      </g>
    </Frame>
  );
}

function Laberinto() {
  return (
    <Frame>
      <g stroke={GRASS_DARK} strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M40 60 H160" />
        <path d="M40 60 V120" />
        <path d="M60 80 H140" />
        <path d="M60 80 V120" />
        <path d="M80 100 H120" />
        <path d="M80 100 V120" />
        <path d="M160 60 V100" />
        <path d="M140 100 H160" />
      </g>
      <g className="anim-drift" style={{ transformOrigin: "100px 110px" }}>
        <circle cx="100" cy="110" r="5" fill="#ba1a1a" />
        <rect x="98" y="110" width="4" height="8" fill="#ba1a1a" rx="1" />
      </g>
    </Frame>
  );
}

function Hamacas() {
  return (
    <Frame>
      <rect x="40" y="40" width="4" height="80" fill={TRUNK} />
      <rect x="156" y="40" width="4" height="80" fill={TRUNK} />
      <circle cx="42" cy="40" r="14" fill={GRASS} />
      <circle cx="158" cy="40" r="14" fill={GRASS} />
      <g className="anim-sway" style={{ transformOrigin: "100px 70px" }}>
        <path
          d="M44 80 Q100 120 156 80"
          stroke="#ba1a1a"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M44 80 Q100 120 156 80"
          stroke={ACCENT}
          strokeWidth="2"
          fill="none"
          strokeDasharray="3 5"
          strokeLinecap="round"
        />
      </g>
    </Frame>
  );
}

function Picnic() {
  return (
    <Frame>
      <Tree x={30} y={108} />
      <g className="anim-bob" style={{ transformOrigin: "100px 100px" }}>
        <rect x="60" y="100" width="80" height="20" fill="#ba1a1a" />
        <path d="M60 100 L60 120 M140 100 L140 120" stroke={ACCENT} strokeWidth="3" />
        <path d="M70 100 L70 120 M90 100 L90 120 M110 100 L110 120 M130 100 L130 120" stroke={ACCENT} strokeWidth="2" />
        <rect x="62" y="118" width="6" height="14" fill={TRUNK} />
        <rect x="132" y="118" width="6" height="14" fill={TRUNK} />
        <circle cx="80" cy="96" r="5" fill={SUN} />
        <rect x="108" y="92" width="10" height="8" fill={ACCENT} stroke={GRASS_DARK} strokeWidth="1" />
      </g>
    </Frame>
  );
}

function Juegos() {
  return (
    <Frame>
      <Tree x={26} y={110} delay={0.3} />
      <Tree x={174} y={112} delay={0.9} />
      <g>
        <line x1="60" y1="70" x2="60" y2="120" stroke={GRASS_DARK} strokeWidth="3" />
        <line x1="140" y1="70" x2="140" y2="120" stroke={GRASS_DARK} strokeWidth="3" />
        <line x1="60" y1="70" x2="140" y2="70" stroke={GRASS_DARK} strokeWidth="3" />
        <g className="anim-sway" style={{ transformOrigin: "100px 70px" }}>
          <line x1="100" y1="70" x2="100" y2="108" stroke={GRASS_DARK} strokeWidth="2" />
          <rect x="92" y="106" width="16" height="6" fill="#ba1a1a" rx="2" />
        </g>
        <path d="M40 124 Q70 96 100 124" stroke="#ba1a1a" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
    </Frame>
  );
}

function RelojSol() {
  return (
    <Frame>
      <circle cx="100" cy="105" r="46" fill={STONE} />
      <circle cx="100" cy="105" r="40" fill={ACCENT} opacity="0.6" />
      <g stroke={GRASS_DARK} strokeWidth="2" strokeLinecap="round">
        <line x1="100" y1="68" x2="100" y2="74" />
        <line x1="100" y1="136" x2="100" y2="142" />
        <line x1="63" y1="105" x2="69" y2="105" />
        <line x1="131" y1="105" x2="137" y2="105" />
      </g>
      <g className="anim-spin-slow" style={{ transformOrigin: "100px 105px" }}>
        <path d="M100 105 L100 70" stroke={GRASS_DARK} strokeWidth="4" strokeLinecap="round" />
        <circle cx="100" cy="105" r="5" fill={GRASS_DARK} />
      </g>
    </Frame>
  );
}

function Jardin() {
  return (
    <Frame>
      <Tree x={28} y={108} delay={0.2} />
      <Tree x={172} y={110} delay={0.8} />
      <g className="anim-bob" style={{ transformOrigin: "70px 110px" }}>
        <circle cx="70" cy="106" r="7" fill="#ba1a1a" />
        <circle cx="63" cy="100" r="5" fill="#ba1a1a" />
        <circle cx="77" cy="100" r="5" fill="#ba1a1a" />
        <circle cx="70" cy="94" r="5" fill="#ba1a1a" />
        <circle cx="70" cy="106" r="2.5" fill={SUN} />
        <line x1="70" y1="113" x2="70" y2="128" stroke={GRASS_DARK} strokeWidth="2" />
      </g>
      <g className="anim-bob" style={{ transformOrigin: "130px 112px", animationDelay: "0.6s" }}>
        <circle cx="130" cy="108" r="6" fill={SUN} />
        <circle cx="124" cy="103" r="4" fill={SUN} />
        <circle cx="136" cy="103" r="4" fill={SUN} />
        <circle cx="130" cy="98" r="4" fill={SUN} />
        <circle cx="130" cy="108" r="2" fill={GRASS_DARK} />
        <line x1="130" y1="114" x2="130" y2="128" stroke={GRASS_DARK} strokeWidth="2" />
      </g>
      <g className="anim-spin-slow" style={{ transformOrigin: "100px 92px" }}>
        <path
          d="M100 92 m -16 0 a 16 16 0 1 0 32 0 a 12 12 0 1 1 -24 0 a 8 8 0 1 0 16 0 a 4 4 0 1 1 -8 0"
          fill="none"
          stroke={GRASS_DARK}
          strokeWidth="2"
        />
      </g>
    </Frame>
  );
}

function Vivero() {
  return (
    <Frame>
      <rect x="40" y="80" width="120" height="50" fill={ACCENT} opacity="0.6" stroke={GRASS_DARK} strokeWidth="2" rx="4" />
      <path d="M40 80 L100 50 L160 80" fill={ACCENT} opacity="0.7" stroke={GRASS_DARK} strokeWidth="2" />
      <line x1="70" y1="80" x2="70" y2="130" stroke={GRASS_DARK} strokeWidth="1.5" />
      <line x1="100" y1="50" x2="100" y2="130" stroke={GRASS_DARK} strokeWidth="1.5" />
      <line x1="130" y1="80" x2="130" y2="130" stroke={GRASS_DARK} strokeWidth="1.5" />
      <g className="anim-sway" style={{ transformOrigin: "70px 130px" }}>
        <rect x="68" y="118" width="4" height="12" fill={TRUNK} />
        <circle cx="70" cy="114" r="6" fill={GRASS} />
      </g>
      <g className="anim-sway" style={{ transformOrigin: "100px 130px", animationDelay: "0.6s" }}>
        <rect x="98" y="116" width="4" height="14" fill={TRUNK} />
        <circle cx="100" cy="111" r="7" fill={GRASS_DARK} />
      </g>
      <g className="anim-sway" style={{ transformOrigin: "130px 130px", animationDelay: "1.2s" }}>
        <rect x="128" y="118" width="4" height="12" fill={TRUNK} />
        <circle cx="130" cy="114" r="6" fill={GRASS} />
      </g>
    </Frame>
  );
}

function Cafeteria() {
  return (
    <Frame>
      <Tree x={28} y={108} delay={0.3} />
      <g className="anim-bob" style={{ transformOrigin: "110px 96px" }}>
        <rect x="90" y="94" width="40" height="28" fill={ACCENT} stroke={GRASS_DARK} strokeWidth="2" rx="3" />
        <path d="M130 100 q12 0 12 10 t -12 10" fill="none" stroke={GRASS_DARK} strokeWidth="2" />
        <rect x="92" y="94" width="36" height="6" fill="#ba1a1a" rx="2" />
      </g>
      <g style={{ transformOrigin: "108px 86px" }}>
        <path
          d="M100 88 q -2 -8 4 -10 q -2 8 4 10"
          stroke={ACCENT}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          className="anim-drift"
        />
        <path
          d="M112 88 q -2 -8 4 -10 q -2 8 4 10"
          stroke={ACCENT}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          className="anim-drift"
          style={{ animationDelay: "1s" }}
        />
      </g>
    </Frame>
  );
}

function Estacionamiento() {
  return (
    <Frame>
      <rect x="-10" y="118" width="220" height="22" fill={GRASS_DARK} />
      <line x1="20" y1="118" x2="20" y2="140" stroke={ACCENT} strokeWidth="2" strokeDasharray="4 4" />
      <line x1="80" y1="118" x2="80" y2="140" stroke={ACCENT} strokeWidth="2" strokeDasharray="4 4" />
      <line x1="140" y1="118" x2="140" y2="140" stroke={ACCENT} strokeWidth="2" strokeDasharray="4 4" />
      <g className="anim-drift" style={{ transformOrigin: "110px 110px" }}>
        <rect x="80" y="98" width="60" height="18" fill="#ba1a1a" rx="4" />
        <rect x="92" y="90" width="36" height="14" fill="#ba1a1a" rx="3" />
        <rect x="96" y="92" width="28" height="10" fill={ACCENT} opacity="0.7" rx="2" />
        <circle cx="92" cy="118" r="5" fill={GRASS_DARK} />
        <circle cx="128" cy="118" r="5" fill={GRASS_DARK} />
      </g>
    </Frame>
  );
}

const MAP: Record<string, () => React.ReactElement> = {
  senderos: Senderos,
  ciclovia: Ciclovia,
  lagos: Lagos,
  futgolf: Futgolf,
  "parque-perros": ParquePerros,
  laberinto: Laberinto,
  hamacas: Hamacas,
  picnic: Picnic,
  "juegos-infantiles": Juegos,
  "reloj-de-sol": RelojSol,
  "jardin-nativo": Jardin,
  vivero: Vivero,
  cafeteria: Cafeteria,
  estacionamiento: Estacionamiento,
};

export function AttractionIllustration({ slug, className }: Props) {
  const Component = MAP[slug] ?? Senderos;
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <Component />
    </div>
  );
}
