-- getorbys.com now serves Orbys, the online store for small Argentine businesses.
-- Replace the agency-management copy of the `orbys` product and point it at the new domain.
-- Re-running it sets the same values.

update public.products
set
  name = 'Orbys',
  url = 'https://getorbys.com',
  translations = '{"es": {"tagline": "Tu local, online. Y que tus clientes vuelvan.", "description": "Tu carta online con pedidos, cobro con Mercado Pago y puntos para tus clientes. 0% de comisión por pedido."},
     "en": {"tagline": "Your shop, online. And customers who come back.", "description": "Your online menu with orders, Mercado Pago payments and points for your customers. 0% commission per order."},
     "it": {"tagline": "Il tuo locale, online. E che i tuoi clienti tornino.", "description": "Il tuo menu online con ordini, pagamenti con Mercado Pago e punti per i tuoi clienti. 0% di commissione per ordine."}}'::jsonb
where slug = 'orbys';
