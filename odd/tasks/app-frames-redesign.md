# Update Elevate and Stagionaly frames to the redesign

## Objective

Replace the Elevate and Stagionaly gallery screenshots and cover phone screenshots on facundopascale.dev with the redesigned Figma frames.

## Specs

- S1 — User request (verbatim): "me gustaria que actualicemos los frames que estamos mostrando tanto de elevate ocmo de stagionly porque hicimos cambios en el diseno" … "usa el mcp de figma para ir a los archivos y sacar los frames de ahi" … "y en miu pagina personal tambien".
- S2 — The Coach rest-timer slot uses the "Rutina del cliente (Hoy)" frame, renamed `coach-client-routine` with alt text describing the client's routine for today with set logging.
- S3 — Stagionaly cover uses "Ofertas + Detalle"; Elevate cover uses the coach client routine and the gym classes frames.
- S4 — Gallery `src`, `width`, `height` and alt text (es and en) match the new files; nothing distorts (resize keeps aspect, phones crop from the top when cropped).

## Constraints

- Frames come from the parent's local Figma @2x exports (`/tmp/figma-frames/`), not the Figma MCP.
- No push, merge, deploy or Supabase changes.
- TDD where a pinned name changes; runner: `pnpm -s test` (Vitest) and `pnpm exec playwright test`.

## Tasks

- [x] T1 — Regenerate the Elevate and Stagionaly gallery webps from the new frames.
- [x] T2 — Update gallery frontmatter (src, size, alt) in es and en.
- [x] T3 — Replace the cover phone screenshots and re-render both covers.
- [x] T4 — Run checks (test, check, lint, prettier, build, e2e for work pages).

## Log

- L1 — Request: "me gustaria que actualicemos los frames que estamos mostrando tanto de elevate ocmo de stagionly porque hicimos cambios en el diseno" … "usa el mcp de figma para ir a los archivos y sacar los frames de ahi" … "y en miu pagina personal tambien". Decisions: rest-timer slot → "Rutina del cliente (Hoy)"; Stagionaly cover → "Ofertas + Detalle".
- L2 — Done. Gallery webps at quality 82. Elevate desktops resized to 1200 wide (coach 1200×940, gym 1200×1400, nutri 1200×750). Elevate phones kept full-length at 390 wide (routine 390×1000, client detail 390×844, gym classes 390×844, nutri plan 390×1380): that is the existing Elevate convention, the grid crops phones to 9:19.5 and the lightbox e2e test relies on the nutri plan being a tall scroll capture. Stagionaly phones cropped from the top to 780×1688 (the chat frame is 1688 tall, so 1695 was not reachable without upscaling). Cover assets: Elevate 390×844, Stagionaly 780×1691 (393×852 aspect; the old 780×1760 assets were slightly stretched in the frame). `coach-rest-timer.webp` renamed to `coach-client-routine.webp` and overwritten. RED: `tests/unit/work-gallery-assets.test.ts` failed on the missing `coach-client-routine` entry; GREEN: 5 passed. `pnpm -s test` 336 passed; `check` 0 errors; lint and prettier clean; build ok; work-page e2e 67 passed.
