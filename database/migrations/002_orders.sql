create table if not exists orders (
  id uuid primary key default uuid_generate_v4(),
  customer_id uuid references customers(id),
  stripe_session_id text unique,
  status text not null default 'pending',
  total_cents integer not null,
  items jsonb not null default '[]',
  shipping_address jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_orders_stripe_session on orders(stripe_session_id);
create index if not exists idx_orders_customer on orders(customer_id);
