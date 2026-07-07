# STYLE GUIDE — Identidad visual

## Principios

1. **Naturaleza primero.** El parque es el protagonista — la UI es el marco, no el cuadro.
2. **Fidelidad al diseño.** El prototipo "Landing La Queretana v2" es la spec canónica: copy, colores, jerarquía y animaciones se respetan 1:1.
3. **Editorial cálido.** Serif expresiva (Lora) para display, sans humanista (Karla) para todo lo demás, sobre cremas cálidas.
4. **WCAG AA mínimo.** Contraste 4.5:1 para texto normal, 3:1 para UI/texto grande. Foco visible en todo elemento interactivo.
5. **Performance es estética.** Si un efecto degrada LCP, no va.

## Paleta

Horneada desde los defaults del prototipo. Variables CSS definidas en `src/app/globals.css` (`:root`).

| Token | Valor | Uso |
|---|---|---|
| `--lqa` | `#2f6b3f` | verde principal: CTAs, énfasis, tarjeta imperdible 01 |
| `--lqad` | `#245232` | verde oscuro: hover de CTAs (inset fill), gradiente llegar |
| `--lqw` | `#c2643f` | terracota: eyebrows, separadores, pin, tarjeta imperdible 02 |
| `--lqab` | `rgba(47,107,63,.35)` | bordes/underline suaves del verde |
| `--lqash` | `rgba(47,107,63,.32)` | sombra del CTA principal |
| `--lqasf` | `rgba(47,107,63,.12)` | fill suave en hovers circulares (+ del FAQ, ↗ de cards) |

### Superficies y tinta

| Valor | Uso |
|---|---|
| `#f4f1e8 → #f1efe3 → #eaeedd` | fondo de página (gradiente vertical crema) |
| `#faf8f0` / `rgba(255,255,255,.7–.95)` | cards y paneles claros |
| `#22301f` | tinta principal, fondos oscuros (preloader, imperdible 03, footer) |
| `#3a4536`, `#5a6152`, `#6b7263`, `#8a917d` | grises verdosos de texto secundario |
| `rgba(244,241,232,…)` | texto y bordes sobre fondos oscuros |

## Tipografía

Self-hosted en `public/fonts/` (woff2 variables, subsets latin + latin-ext). Sin requests externos.

- **Lora** (500–700, normal e itálica) — display: h1/h2, nombres de tarjetas, cifras de stats, wordmark.
- **Karla** (400–800) — body, navegación, botones, labels.

| Estilo | Spec |
|---|---|
| Hero h1 | Lora 700, `clamp(44px,7vw,84px)`, lh 1.02, tracking −0.02em, énfasis en itálica verde |
| Section h2 | Lora 700, `clamp(32px,4.5vw,52px)`, lh 1.05, tracking −0.015em |
| Eyebrow | Karla 800, 12px, tracking 0.2em, uppercase, terracota `--lqw` |
| Body | Karla 400–500, 14–18px, lh 1.5–1.6 |
| Botones | Karla 800, 13–15.5px |

## Layout

- Contenedor `max-width: 1080px` con padding lateral 24px.
- Header flotante fijo translúcido (blur + saturate) con anchors.
- Secciones ancladas con `scroll-margin-top: 90px`; `html { scroll-behavior: smooth }`.
- Grids responsivos con `repeat(auto-fill|auto-fit, minmax(300–320px, 1fr))` — sin media queries.
- Imperdibles: tarjetas `position: sticky` apiladas (top 104/130/156px).
- Radios generosos: 26–34px en tarjetas y paneles, 999px en pills.

## Animación

Keyframes en `globals.css`, prefijo `lq`:

- `lqkb` — Ken Burns (scale 1→1.13 + translate) en fotos y escenas ilustradas, 14–18s alternate.
- `lqmq` — marquee infinito (translateX −50%), 26s linear.
- `lqpulse` — punto "Abierto hoy", 2s.
- `lqspin` — spinner del preloader, 1s.
- Reveals: atributo `data-rv` (`up`/`left`/`scale`/`blur`), stagger 55 ms, easing `cubic-bezier(.22,.61,.36,1)` (ritmo "agil").
- Hovers: fill inset por `box-shadow` en botones, `translateY(-8px)` en cards, rotación 45° en círculos + / ↗. Clases `lq-hv-*` en `globals.css`.

## Componentes

- **Sin librerías de UI.** CSS plano + estilos inline JSX fieles al diseño. Sin Tailwind, sin shadcn, sin lucide.
- **Escenas ilustradas:** cada foto se monta sobre una escena CSS (cielo en gradiente + colinas + sol terracota) generada con los helpers `SC`/`HILL`/`SUN` de `src/content/landing.ts` — sirve de placeholder pintado mientras carga la imagen.
- **Imágenes:** siempre `next/image` con `width`/`height` reales. Lazy por defecto, `priority` sólo en hero.
- **Glass:** paneles translúcidos `rgba(244,241,232,.72–.92)` + `backdrop-filter: blur` en header, popups y tags.

## No-go

- ❌ Carruseles automáticos sin pausa accesible.
- ❌ Texto sobre fondo fotográfico sin overlay/gradiente que asegure contraste.
- ❌ Modal/popup en mobile que tape >70% pantalla sin escape claro.
- ❌ Cookies banners salvo que sean legalmente requeridas.
- ❌ Emojis decorativos en headings (sí en chips/labels si aporta).
- ❌ Fuentes o assets desde CDNs externos — todo self-hosted.
