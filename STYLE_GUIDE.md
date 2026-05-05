# STYLE GUIDE — Identidad visual

## Principios

1. **Naturaleza primero.** El parque es el protagonista — la UI es el marco, no el cuadro.
2. **Mobile-first.** Diseñamos primero para 360px. Desktop es enriquecimiento.
3. **Alta densidad fotográfica.** Las fotos del parque ocupan espacio generoso; el texto es soporte.
4. **WCAG AA mínimo.** Contraste 4.5:1 para texto normal, 3:1 para UI/text grande. Foco visible en todo elemento interactivo.
5. **Performance es estética.** Si un efecto degrada LCP, no va.

## Paleta (Material 3 verde, light only)

Sistema clonado del proyecto Stitch "La Queretana Digital Guide". Sin dark mode en v1. Tokens definidos en `src/app/globals.css`.

### Surfaces y texto

| Token | Valor | Uso |
|---|---|---|
| `--background` | `#f9f9f9` | fondo página |
| `--foreground` | `#1a1c1c` | texto principal |
| `--surface-container-lowest` | `#ffffff` | cards elevadas |
| `--surface-container-low` | `#f3f3f3` | superficie sutil |
| `--surface-container` | `#eeeeee` | superficie media |
| `--surface-container-high` | `#e8e8e8` | superficie alta |
| `--on-surface-variant` | `#42493e` | texto secundario |
| `--outline` | `#72796e` | divisores fuertes |
| `--outline-variant` | `#c2c9bb` | divisores sutiles |

### Color

| Token | Valor | Uso |
|---|---|---|
| `--primary` | `#154212` | CTAs, links, énfasis |
| `--primary-container` | `#2d5a27` | superficies primary |
| `--on-primary-container` | `#9dd090` | texto sobre primary-container |
| `--primary-fixed` | `#bcf0ae` | chips, badges claros |
| `--primary-fixed-dim` | `#a1d494` | hover sobre fixed |
| `--secondary` | `#016e21` | acentos secundarios |
| `--secondary-container` | `#99f899` | superficies secondary |
| `--on-secondary-container` | `#0f7427` | texto sobre secondary-container |
| `--destructive` | `#ba1a1a` | errores, acciones destructivas |

### Radius

`--radius` por defecto `1rem`. Variantes: `lg 2rem`, `xl 3rem`, `full` pill.

### Espaciado (tokens custom)

Unit base 8px. Expuestos como utilities Tailwind:

| Token | Valor | Utility |
|---|---|---|
| `--element-gap` | 12px | `gap-element-gap` |
| `--gutter` | 16px | `gap-gutter` |
| `--container-padding` | 20px | `p-container-padding` |
| `--margin-page` | 24px | `p-margin-page` |

shadcn sigue siendo la base de componentes, pero el tema corre sobre estos tokens propios — no sobre el preset Nova original.

## Tipografía

- **Inter** única vía `next/font/google` (display, body y headings). Sin Geist, sin Space Grotesk.
- Escala canónica:

| Estilo | Tamaño/line-height | Tracking | Weight |
|---|---|---|---|
| `display-lg` | 40 / 48 | -0.02 | 600 |
| `headline-md` | 28 / 36 | -0.01 | 600 |
| `title-lg` | 20 / 28 | — | 500 |
| `body` | 16 / 24 | — | 400 |
| `label-caps` | 12 / 16 | 0.05 | 600 uppercase |

## Espaciado y layout

- Página usa `p-margin-page` (24px) en mobile.
- Bento grid 8/4 + 4/8 como patrón dominante en home y galería.
- `<main>` reserva `pb-32` para no taparse con la bottom nav floating.

## Componentes

- **Base:** shadcn/ui (Radix primitives). Nunca reescribir lo que ya da shadcn — extenderlo con `cn()`.
- **Iconos:** `lucide-react` (los Material Symbols del mockup Stitch se sustituyeron para respetar la regla "no `<link>` a Google Fonts").
- **Imágenes:** siempre `next/image` con `sizes` correcto. Lazy por defecto, `priority` sólo en hero.
- **Animaciones:** sutiles. `transition-colors`, `transition-transform`. Evitar Framer Motion salvo necesidad real.

## Utilities propias

- `glass-panel` — superficie translúcida con blur (status bars, detail cards sobre mapa).
- `label-caps` — preset tipográfico para etiquetas en mayúsculas.
- `no-scrollbar` — oculta scrollbars en filas de filter pills.

## Patrones específicos del parque

- **AttractionCard:** tarjeta-imagen con gradient por categoría + chip pill `primary-fixed` con título.
- **BottomNav** (`src/components/site/bottom-nav.tsx`): client component, floating pill mobile, oculto en `md+`.
- **Filter pills:** fila horizontal con `no-scrollbar`, estado activo en `primary-fixed`.
- **Mapas glass:** `/como-llegar` simula mapa con SVG paths + glass status bar + detail card + pins glass.
- **ParkStatus:** badge "PARQUE ABIERTO" / "PARQUE CERRADO" en `/como-llegar` — calculado server-side con `getParkStatus(now)` (`Intl.DateTimeFormat`, `timeZone: "America/Mexico_City"`) contra `park.hours.opens/closes`. Devuelve `{ open, label, detail }`. Refresco vía ISR 60s.

## No-go

- ❌ Carruseles automáticos sin pausa accesible.
- ❌ Texto sobre fondo fotográfico sin overlay/gradiente que asegure contraste.
- ❌ Modal/popup en mobile que tape >70% pantalla sin escape claro.
- ❌ Cookies banners salvo que sean legalmente requeridas.
- ❌ Emojis decorativos en headings (sí en chips/labels si aporta).
