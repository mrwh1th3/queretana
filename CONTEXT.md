# CONTEXT — Reglas de negocio

## Cliente / Producto

Landing informativa (one-page) del **Parque La Queretana**, parque intraurbano operado por el Municipio de Querétaro, ubicado en la delegación Félix Osores (zona norponiente, dentro del Área Natural Protegida Jurica Poniente). Primera etapa: 95.5 hectáreas.

## Audiencia

- **Primaria:** familias queretanas que buscan información práctica para visitar el parque (cómo llegar, qué hacer, horarios, qué llevar).
- **Secundaria:** turistas y visitantes ocasionales del estado.
- Acceso al parque es **gratuito** — la web no vende nada.

## Objetivo

Que un visitante en celular, en menos de 30 segundos, sepa:
1. Qué puede hacer en el parque.
2. Cómo llegar.
3. Si está abierto ahora.

Todo se responde en una sola página con anchors: `#hacer`, `#imperdibles`, `#faq`, `#llegar`.

## Atracciones del parque (referencia)

Senderos para caminata y bici, ciclovía, área de picnic, área de hamacas, laberinto, parque para perros, lagos artificiales (14 estanques con agua tratada), canchas de futgolf, juegos infantiles, zonas para acampar, reloj de sol, jardín nativo, jardín espiral, prado deportivo, vivero, pérgolas, cafetería, sanitarios, estacionamiento.

## Reglas que NO son código

- **Sin DB, sin auth, sin backend en v1.** Todo el contenido es estático/SSG, vive en `src/content/`.
- **Sin formularios que envíen datos en v1** (no hay backend que reciba submissions). El campo de correo del popup "¿Te avisamos de eventos y cierres?" es visual: no envía nada a ningún servidor. Cualquier contacto real sale por canal telefónico oficial del parque (Administración 442 238 7700).
- **Tono editorial:** español MX, cercano, familiar, sin formalismos. Evitar lenguaje burocrático municipal.
- **Sin tracking invasivo.** Si se añade analytics, sólo Vercel Analytics o similar privacy-first.
- **Sin promesas de eventos/horarios específicos** que no estén confirmados oficialmente — marcar `<!-- TODO: confirmar con cliente -->` cuando falte info.
- **Idioma único:** español. Nada de i18n en v1.

## Lo que NO es esta web

- No es la web oficial del Municipio de Querétaro (esa existe en `municipiodequeretaro.gob.mx`).
- No es un dashboard administrativo.
- No es una app de reservas.

## Contenido pendiente (v1)

- **App del parque:** la landing la anuncia como "próximamente en tiendas"; no hay enlaces a tiendas todavía.
- **Suscripción a avisos:** el popup de avisos no captura correos aún (sin backend).
