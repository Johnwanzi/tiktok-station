insert into products (slug, name, description, price_cents, currency)
values (
  'trio-charge-station',
  'Trio Charge Station',
  'The Trio Charge Station lets you charge your phone, wireless earbuds, and smartwatch simultaneously from a single surface.',
  4999,
  'USD'
) on conflict (slug) do nothing;
