# Queretana

Web app informativa del **Parque La Queretana** — parque intraurbano de 95.5 ha en la delegación Félix Osores, Querétaro.

## Stack

- **Next.js 16** (App Router, Server Components, SSG)
- **TypeScript** estricto
- **Tailwind CSS v4** + **shadcn/ui** (Radix) con tokens Material 3 verde (light only)
- **Inter** vía `next/font/google` como tipografía única
- **Vercel** para deploy

Patrones de UI dominantes: bento grid 8/4 + 4/8, filter pills, glass panels en mapas, bottom nav floating pill en mobile.

Frontend-only en v1: sin DB, sin auth, sin backend. Datos del parque viven en `src/content/`.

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
  app/              # rutas (App Router)
    page.tsx        # /
    atracciones/    # /atracciones
    como-llegar/    # /como-llegar
    actividades/    # /actividades
    galeria/        # /galeria — Próximamente
    reportar/       # /reportar — compositor de reporte ciudadano (sin backend)
  components/
    ui/             # shadcn components
  lib/              # utils (cn, helpers)
  content/          # datos estáticos del parque (TODO)
public/             # imágenes, mapas, og
```

## Documentación del proyecto

- [`CONTEXT.md`](./CONTEXT.md) — reglas de negocio, audiencia, objetivo
- [`ARCH.md`](./ARCH.md) — arquitectura y flujo de datos
- [`STYLE_GUIDE.md`](./STYLE_GUIDE.md) — paleta, tipografía, principios visuales
- [`CLAUDE.md`](./CLAUDE.md) — instrucciones para Claude Code en este repo

## Deploy

Sugerido: `npm i -g vercel` y luego `vercel` en la raíz del proyecto.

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
| `/opengraph-image` | `src/app/opengraph-image.tsx` |
