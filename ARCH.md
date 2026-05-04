# ARCH — Arquitectura técnica

## Flujo de datos

```
Browser
  ↓ HTTP
Vercel Edge / CDN
  ↓
Next.js (App Router, RSC, SSG)
  ↓ import
src/content/*.{ts,json,mdx}    ← datos estáticos del parque
```

Todo se prerenderiza en build. Sin runtime DB, sin APIs externas en v1. El usuario sólo consume HTML/JS/CSS estático servido por Vercel CDN.

## Rendering

- **Server Components por defecto.** `'use client'` sólo cuando hay interacción real (menú móvil, carrusel, mapa interactivo).
- **SSG completo.** Cada página exporta o usa datos sincrónicos de `src/content/`.
- **Cache Components / PPR:** opcional en v1; añadir cuando haya partes dinámicas.
- **Imágenes:** siempre `next/image`. Las del parque deben tener `width`/`height` reales y `alt` descriptivo.
- **Fuentes:** `next/font/google` con **Inter** única (display + body + headings). No CSS imports externos.

## Estructura de carpetas

```
src/
  app/
    layout.tsx           # root layout, fuentes, metadata global
    page.tsx             # / — hero + resumen + CTA principales
    atracciones/
      page.tsx           # /atracciones — listado/grid
      [slug]/page.tsx    # /atracciones/<slug> — detalle (TODO si hace falta)
    como-llegar/
      page.tsx           # /como-llegar — mapa + transporte + estacionamiento
    actividades/
      page.tsx           # /actividades — qué hacer (eventos, horarios, recomendaciones)
    galeria/
      page.tsx           # /galeria — fotos del parque
    not-found.tsx        # 404
  components/
    ui/                  # shadcn (button, card, etc.)
    site/                # header, footer, nav (custom de la web)
                         #   bottom-nav.tsx — floating pill mobile (client)
    park/                # componentes específicos: AttractionCard, ParkMap, etc.
  lib/
    utils.ts             # cn() de shadcn
    content.ts           # helpers para leer src/content (TODO)
  content/
    attractions.ts       # array tipado de atracciones (TODO)
    activities.ts        # array tipado de actividades (TODO)
    park.ts              # metadata del parque: dirección, coords, horarios (TODO)
public/
  images/park/           # fotos del parque
  og/                    # imágenes Open Graph
  favicon.ico
```

## Rutas

| Ruta | Propósito | Tipo |
|---|---|---|
| `/` | Landing — hero, resumen, links rápidos | SSG |
| `/atracciones` | Listado de las 15+ atracciones | SSG |
| `/como-llegar` | Mapa, transporte público, accesos, estacionamiento | SSG |
| `/actividades` | Qué hacer: caminar, andar en bici, picnic, etc. | SSG |
| `/galeria` | Fotos del parque | SSG |

## Decisiones clave

- **Sin DB.** Todo lo que cambie poco vive en TS/JSON/MDX dentro del repo. Si en el futuro hay contenido dinámico → añadir Vercel Marketplace storage (Neon/Upstash), no antes.
- **Sin API routes** salvo que sean estrictamente necesarias (ej. revalidate webhook). Si aparecen, documentarlas aquí.
- **Mapa:** decidir entre embed de Google Maps (más simple, gratis, marca terceros), Mapbox GL (más control, requiere token) o estático con marker. **TODO** confirmar.
- **MDX vs TS-only para contenido:** empezar con TS/JSON tipado. Migrar a MDX si los textos crecen. **TODO** revisar.

## Integraciones / herramientas

- **Stitch MCP** (Google) configurado a nivel proyecto en `.mcp.json`. Ya validó el design system (Material 3 verde light) clonado del proyecto "La Queretana Digital Guide" — ver `STYLE_GUIDE.md`.
- **Vercel** para deploy. CLI sugerido: `npm i -g vercel`.
- **shadcn/ui** sobre Radix con CSS variables propias (tokens Material 3), `lucide-react` para iconos, `Inter` vía `next/font/google`.

## Performance targets

- LCP < 2.5s en 4G mobile.
- CLS < 0.1.
- TTI < 3.5s en 4G mobile.
- Lighthouse Performance ≥ 90 mobile en producción.
