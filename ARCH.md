# ARCH — Arquitectura técnica

## Flujo de datos

```
Browser
  ↓ HTTP
Vercel Edge / CDN
  ↓
Next.js (App Router, RSC, SSG)
  ↓ import
src/content/landing.ts    ← datos estáticos de la landing (tipados)
```

Todo se prerenderiza en build. Sin runtime DB, sin APIs externas en v1. El usuario sólo consume HTML/JS/CSS estático servido por Vercel CDN.

## Rendering

- **Server Components por defecto.** `'use client'` sólo cuando hay interacción real. Actuales: `overlays.tsx` (preloader, popups, reveals por scroll, count-up) y `faq.tsx` (acordeón).
- **SSG.** La única ruta `/` usa datos sincrónicos de `src/content/landing.ts` y se prerenderiza estática.
- **Imágenes:** siempre `next/image` con `width`/`height` reales y `alt` descriptivo. `priority` sólo en el hero.
- **Fuentes:** woff2 variables self-hosted en `public/fonts/` con `@font-face` en `globals.css` (Karla 400–800, Lora 500–700 normal e itálica, subsets latin + latin-ext). **Cero requests externos** — nada de `fonts.googleapis.com` ni CDNs.
- **Estilos:** el diseño canónico ("Landing La Queretana v2") es inline styles + CSS plano. Se traslada 1:1 como objetos `style` de JSX; los estados hover/focus y keyframes viven como clases `lq-*` en `globals.css`. Sin Tailwind, sin CSS modules, sin styled-components.

## Estructura de carpetas

```
src/
  app/
    layout.tsx           # root layout: metadata global (es_MX), og-image estática
    page.tsx             # / — one-page: hero → marquee → hacer → stats → imperdibles → faq → llegar → footer
    globals.css          # @font-face, paleta (--lqa/--lqad/--lqw…), keyframes lq*, clases hover
    sitemap.ts           # /sitemap.xml — solo /
    robots.ts            # /robots.txt allow-all + referencia a sitemap
  components/
    site-header.tsx      # header flotante translúcido con anchors
    hero.tsx             # h1 + CTAs + escena ilustrada con foto Ken Burns
    marquee.tsx          # cinta infinita de actividades (CSS animation)
    activities.tsx       # #hacer — grid de 6 tarjetas (escena ilustrada + foto + tag)
    stats.tsx            # métricas con count-up (data-count, animado por overlays)
    imperdibles.tsx      # #imperdibles — 3 tarjetas sticky apiladas
    faq.tsx              # #faq — acordeón (client, estado open único)
    como-llegar.tsx      # #llegar — panel gradiente con transportes + mapa con pin
    site-footer.tsx      # footer big type
    overlays.tsx         # client: preloader, popup "Planea tu visita" (2.1s),
                         # popup avisos (50% scroll), reveals data-rv, count-up data-count
  content/
    landing.ts           # ACTIVITIES, FAQS, STATS, MARQUEE_ITEMS, imágenes tipadas
public/
  assets/                # jpg: futgolf, disc-golf, lagos, ciclovia, senderos, canina,
                         # picnic (hero), aerea (mapa + og:image)
  fonts/                 # karla-latin(-ext), lora-latin(-ext), lora-italic-latin(-ext) .woff2
```

## Rutas

| Ruta | Propósito | Tipo |
|---|---|---|
| `/` | Landing one-page. Secciones ancladas: `#top` (hero), `#hacer`, `#imperdibles`, `#faq`, `#llegar` | SSG |

La navegación interna es por anchors con `scroll-behavior: smooth`; no hay más páginas en v1.

## Comportamientos client-side (portados del prototipo)

- **Preloader:** overlay oscuro 350 ms al cargar (ritmo "agil" horneado).
- **Reveals:** elementos `[data-rv]` (up/left/scale/blur) aparecen al entrar al viewport con stagger de 55 ms y easing `cubic-bezier(.22,.61,.36,1)`.
- **Count-up:** elementos `[data-count]` animan de 0 a su valor (1.7 s, ease-out cúbico) al ser visibles.
- **Popup 1 "Planea tu visita":** a los 2.1 s, cerrable; no reaparece si se cerró.
- **Popup 2 "¿Te avisamos?":** al pasar 50% de scroll, una sola vez.
- **Acordeón FAQ:** un ítem abierto a la vez, transición max-height/opacity.

## Decisiones clave

- **Sin DB.** Todo lo que cambie poco vive en TS tipado dentro del repo (`src/content/landing.ts`). Si en el futuro hay contenido dinámico → añadir Vercel Marketplace storage (Neon/Upstash), no antes.
- **Sin API routes** salvo que sean estrictamente necesarias. Si aparecen, documentarlas aquí.
- **Mapa:** imagen estática (`/assets/aerea.jpg`) con pin ilustrado + CTA a `google.com/maps/search`. Sin embeds ni tokens de terceros.
- **Fidelidad al diseño:** el prototipo "Landing La Queretana v2" es la spec visual. Copy, colores, animaciones y jerarquía se portan verbatim; no se "mejoran".
- **SEO base:** `sitemap.ts` (solo `/`), `robots.ts` (allow-all + sitemap ref), og:image estática `/assets/aerea.jpg`. `metadataBase` en `layout.tsx` resuelve contra `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `http://localhost:3000`. **Cuando el cliente tenga dominio definitivo, debe setear `NEXT_PUBLIC_SITE_URL` en Vercel.**

## Performance targets

- LCP < 2.5s en 4G mobile.
- CLS < 0.1.
- TTI < 3.5s en 4G mobile.
- Lighthouse Performance ≥ 90 mobile en producción.
