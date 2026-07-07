# Queretana

Landing informativa del **Parque La Queretana** — parque intraurbano de 95 ha en Jurica Poniente, Querétaro. One-page: hero, qué hacer, imperdibles, preguntas frecuentes y cómo llegar, con anchors (`#hacer`, `#imperdibles`, `#faq`, `#llegar`).

## Stack

- **Next.js 16** (App Router, Server Components, SSG)
- **TypeScript** estricto
- **CSS plano + estilos inline** fieles al diseño "Landing La Queretana v2" (sin Tailwind, sin shadcn, sin librerías de UI)
- **Karla** (body) y **Lora** (display) como woff2 variables self-hosted en `public/fonts/` — cero requests externos
- **Vercel** para deploy (proyecto `queretana`)

Frontend-only en v1: sin DB, sin auth, sin backend. Datos de la landing viven en `src/content/landing.ts`.

## Comandos

```bash
npm run dev      # localhost:3000
npm run build    # build de producción
npm run start    # servir build
npm run lint     # ESLint
```

## Estructura

```
src/
  app/
    layout.tsx        # metadata es_MX, og-image, globals.css
    page.tsx          # / — única ruta (one-page)
    globals.css       # @font-face, keyframes, clases hover, paleta
    sitemap.ts        # /sitemap.xml (solo /)
    robots.ts         # /robots.txt
  components/
    site-header.tsx   # header flotante translúcido
    hero.tsx          # hero con escena ilustrada + foto Ken Burns
    marquee.tsx       # cinta de actividades
    activities.tsx    # grid "Qué hacer" (#hacer)
    stats.tsx         # métricas count-up
    imperdibles.tsx   # sticky stack (#imperdibles)
    faq.tsx           # acordeón (client) (#faq)
    como-llegar.tsx   # panel verde con mapa (#llegar)
    site-footer.tsx   # footer big type
    overlays.tsx      # client: preloader, popups, reveals, count-up
  content/
    landing.ts        # actividades, FAQs, stats, marquee, imágenes (tipado)
public/
  assets/             # jpg del parque (hero, actividades, mapa/og)
  fonts/              # Karla y Lora variables (woff2)
```

## Documentación del proyecto

- [`CONTEXT.md`](./CONTEXT.md) — reglas de negocio, audiencia, objetivo
- [`ARCH.md`](./ARCH.md) — arquitectura y flujo de datos
- [`STYLE_GUIDE.md`](./STYLE_GUIDE.md) — paleta, tipografía, principios visuales
- [`CLAUDE.md`](./CLAUDE.md) — instrucciones para Claude Code en este repo

## Deploy

Vercel, proyecto `queretana`. Sugerido: `npm i -g vercel` y luego `vercel` en la raíz.

### Variable de entorno requerida en Vercel

```
NEXT_PUBLIC_SITE_URL=https://<dominio-definitivo>
```

Sin esta variable, `metadataBase` cae a `VERCEL_PROJECT_PRODUCTION_URL` (auto en Vercel) o a `http://localhost:3000` en local. Setearla cuando el cliente confirme su dominio.

### Archivos SEO generados automáticamente

| URL | Origen |
|---|---|
| `/sitemap.xml` | `src/app/sitemap.ts` |
| `/robots.txt` | `src/app/robots.ts` |

og:image estática: `/assets/aerea.jpg` (vista aérea "Perspectiva Virtual"), declarada en `layout.tsx`.
