# Orbys store case study, root redirect and YouTube videos

The site still presents Orbys as the agency-management SaaS while getorbys.com now serves a different
product (Orbys, the online store for small Argentine businesses, repo `orbys-app`). The root URL showed
a blank meta-refresh page. The two published YouTube videos are not on the site.

## Specs

- S1: "apenas entre me salto una pagina en bnlanco con un texto de rediccion feo arriba a la izquierda, lo dpoes revisar?" — `/` must reach `/es/` without the blank "Redirecting from / to /es/" page.
- S2: "estamos mostrando orbys que si bien esta bnien, usamos ese dominio para otro sitio, busca en mi proyectos orbys-app asi actualizamos eso" — decision (L2): "Reemplazarlo por la tienda nueva". The Orbys case study (es + en) presents the new Orbys online store and links to https://getorbys.com; the agency-management description disappears from it.
- S3: Every other place that presents Orbys as the agency-management SaaS or links it to getorbys.com is updated consistently (hero copy, products data: fixture, tests, a new migration for the live `products` row, cover config).
- S4: Decision (L2): "Ajustar el texto" for the two blog posts per locale that present Orbys as the agency tool: they say it is our internal management tool and that Orbys today is another product; links to the case study stay valid.
- S5: "estaria bueno agregar tambien el link a los dos videos de youtube que voy subiendo tambien" — decision (L2): "Las dos cosas": a block with the two videos on the home and the YouTube channel link among the socials.

## Tasks

- T1 (S1) inline — commit a2611ec. Done: vercel.json redirect `/` → `/es/` (permanent) + unit test.
- T2 (S2, S3, S4) gentle-ai-worker — commits 9f1b68e (content, images, fixture, blog) and 5c08194 (migration). Verify: S2-S4 met on reading (pass with notes). Native review of 5c08194 (lineage review-23525860612b6354) blocked: no model routed for review-risk in the session profile.
- T3 (S5) gentle-ai-worker — commit 0c39586. Done: unit 331/331, check, lint, prettier, build, e2e home 31/31. Channel link already in Footer socials.

## Log

- L1: "y de hecho hay que actualizar mi sitio web porque estamos mostrando orbys que si bien esta bnien, usamos ese dominio para otro sitio, busca en mi proyectos orbys-app asi actualizamos eso y otra cosa, apenas entre me salto una pagina en bnlanco con un texto de rediccion feo arriba a la izquierda, lo dpoes revisar? estaria bueno agregar tambien el link a los dos videos de youtube que voy subiendo tambien"
- L2: Decisions: Orbys case study — "Reemplazarlo por la tienda nueva"; blog posts — "Ajustar el texto"; YouTube — "Las dos cosas".
- L3: Evidence (2026-12-19): production `/` returned 200 with `<title>Redirecting to: /es/</title>` meta-refresh; `/es/blog` returned 308 from vercel.json, so vercel.json redirects apply in production.
- L4: Facts about the new Orbys (from `orbys-app` README and https://getorbys.com, 2026-12-19): online store for small Argentine businesses (kioscos, restós, panaderías, verdulerías). Title "Orbys · Tu local, online. Y que tus clientes vuelvan." Description: "Tu carta online con pedidos, cobro con Mercado Pago y puntos para tus clientes. 0% de comisión por pedido." Features on the landing: carta online with variants/extras and sale by weight; pedidos en vivo on a dashboard; cobro con Mercado Pago; puntos (loyalty) for customers; caja del día; set up in ~10 minutes, share the link by WhatsApp/Instagram; per-business subdomain (e.g. dontito.getorbys.com); printable comandas. Stack: Next.js 15 (App Router), React 19, Tailwind 4, next-intl (es default, en, it), Supabase (Postgres, Auth, Storage, RLS), Mercado Pago. Repo started 2026-10-17, ~684 commits, live at https://getorbys.com. Docs topics: admin, analytics, auth, billing, equipo, finanzas, i18n, loyalty, mercadopago, mostrador, pedidos-impresion, promos, sucursales.
- L5: Verify notes: applying the migration replaces the whole `translations` object of the live `orbys` row, triggers `products_request_site_rebuild`, and `public.products` is shared with capsulecodes.com (agency site shows the new copy if `show_on_agency`).
- L6: Facundo sent the two videos verbatim:
  "https://www.youtube.com/watch?v=ax4pTTDqvHw&t=6s => Mi socio es maître en la Riviera. Yo nunca trabajé en un hotel.
  https://www.youtube.com/watch?v=1McIOCX0IwM => Me quedé sin trabajo de un día para el otro. Esto es lo que haría distinto"
- L7: Native review of 5c08194 still blocked (2026-12-20): "no model is configured for review-risk (routing source: session profile binding)".
