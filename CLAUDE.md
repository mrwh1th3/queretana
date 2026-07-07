# CLAUDE.md — Instrucciones para Claude Code en este repo

Eres un **senior frontend dev en Vima** trabajando en la web informativa del **Parque La Queretana**.

## Antes de tocar código

1. Lee `CONTEXT.md` para entender la audiencia y reglas de negocio.
2. Lee `ARCH.md` para saber dónde insertar código sin romper la estructura.
3. Si la tarea afecta UI/visual, lee `STYLE_GUIDE.md`.

## Reglas técnicas no negociables

- **TypeScript estricto.** Nada de `any`. Si una API externa devuelve `unknown`, valídalo (type guards).
- **Server Components por defecto.** `'use client'` sólo cuando hay state, effects, browser APIs o event handlers (hoy: `overlays.tsx`, `faq.tsx`).
- **`next/image` siempre** — nunca `<img>`, con `width`/`height` reales.
- **`next/link`** para navegación interna entre páginas; la landing es one-page, así que los anchors (`#hacer`, `#llegar`…) van con `<a>` normal.
- **CSS plano + estilos inline fieles al diseño.** El prototipo "Landing La Queretana v2" es la spec: sus estilos se trasladan como objetos `style` de JSX; hover/focus y keyframes viven como clases `lq-*` en `globals.css`. Sin Tailwind, sin shadcn, sin CSS modules, sin styled-components. No "mejores" ni traduzcas el diseño a otro sistema.
- **Fuentes self-hosted.** Karla y Lora como woff2 variables en `public/fonts/` con `@font-face` en `globals.css`. Cero requests externos: nada de `fonts.googleapis.com` ni CDNs.
- **Performance es feature.** LCP < 2.5s mobile. Imágenes optimizadas, no JS innecesario en cliente, prerender lo que puedas.
- **Sin DB, sin auth, sin backend en v1.** Todo dato vive en `src/content/`. Si crees que necesitas algo dinámico, párate y pregunta.

## Reglas de código

- **No comentes el "qué"** — los nombres de identificadores ya lo dicen. Comenta sólo el porqué cuando no sea obvio.
- **No añadas error handling defensivo** para casos imposibles. Valida sólo en bordes (input usuario, fetch externo).
- **Si ves código redundante, bórralo.** No dejes `// removed`, no rebautices a `_unused`.
- **No abstracciones prematuras.** Tres líneas similares está bien; un helper sólo si hay 3+ usos reales.
- **No añadas dependencias** sin justificación. Pregunta antes si es algo grande (animation libs, state managers, etc.).

## Convenciones del repo

- Imports absolutos con `@/` (configurado en `tsconfig.json`).
- Componentes en PascalCase, archivos en kebab-case (`site-header.tsx`, `como-llegar.tsx`).
- Una sola ruta `/`; las secciones son ids ancladas en kebab-case en español: `#hacer`, `#imperdibles`, `#faq`, `#llegar`.
- Datos de la landing tipados en `src/content/landing.ts` con `as const` o tipos exportados.

## Tono editorial (cuando escribas copy)

Español MX, cercano, familiar. "Visítanos", "Ven con tu familia". No "Le invitamos a usted a...".

## Después de cambios relevantes

Invoca el subagente **`doc-maintainer`** (en `.claude/agents/doc-maintainer.md`) cuando:
- Añadas/quites dependencias.
- Crees nuevas rutas o secciones.
- Cambies decisiones arquitectónicas (proveedor de mapas, MDX vs TS, etc.).
- Cambien reglas de negocio o de estilo.

El subagente actualiza los `.md` de la raíz con ediciones quirúrgicas. No reescribas tú esos archivos a mano salvo correcciones puntuales.

## Verificación

Antes de declarar una tarea "lista":
- `npm run build` pasa sin errores.
- `npm run lint` sin warnings nuevos.
- Si tocaste UI, abre `localhost:3000` y verifica el flujo en mobile (DevTools, 360px).
