# TikTok Station

Practical tech accessories for everyday device users. Simple checkout, free shipping, 30-day returns.

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router) | 15 |
| Language | TypeScript (strict) | 5.6 |
| Styling | Tailwind CSS | 3.4 |
| Database | Supabase (PostgreSQL) | 2.45 |
| Payments | Stripe Checkout | 16 |
| Deployment | Vercel | — |

## Project Structure

```
tiktok_station/
├── app/                        # Next.js App Router
│   ├── page.tsx                # Landing page
│   ├── layout.tsx              # Root layout (header, footer, announcement bar)
│   ├── not-found.tsx           # 404 page
│   ├── robots.ts               # SEO robots.txt
│   ├── sitemap.ts              # SEO sitemap.xml
│   ├── store/
│   │   ├── page.tsx            # Shop listing
│   │   ├── products/[slug]/    # Product detail (SSR + Client Component)
│   │   ├── faq/                # FAQ page
│   │   ├── shipping/           # Shipping policy
│   │   ├── returns/            # Returns policy
│   │   └── contact/            # Contact page
│   ├── checkout/
│   │   ├── page.tsx            # Checkout page
│   │   ├── success/            # Payment success
│   │   └── cancel/             # Payment cancelled
│   └── api/
│       ├── checkout/           # POST — create Stripe Checkout Session
│       ├── stripe/webhook/     # POST — Stripe webhook handler
│       └── orders/             # Order API
├── components/
│   ├── ui/                     # Base components (button, input, badge, modal, loading)
│   ├── layout/                 # Site header, footer, announcement bar
│   ├── sections/               # Page sections (hero, benefits, social-proof, guarantee, cta)
│   ├── product/                # Product components (gallery, price, variant-selector, buy-now)
│   └── checkout/               # Checkout components (form, summary, payment-status)
├── content/
│   ├── site.json               # Global config (nav, footer, SEO)
│   ├── products/               # Product data (JSON)
│   └── pages/                  # Page content (faq, shipping, returns)
├── lib/
│   ├── stripe/                 # Stripe server client + helpers
│   ├── supabase/               # Supabase clients (browser / server / admin)
│   ├── db/                     # Database operations (orders, customers, products)
│   ├── validation/             # Input validation (checkout, order)
│   ├── types/                  # TypeScript types (product, checkout, order)
│   ├── utils/                  # Utilities (env, currency, format, slug)
│   └── constants/              # Constants (site, routes)
├── database/
│   └── migrations/             # SQL migrations (products, customers, orders)
├── hooks/                      # React hooks
├── public/                     # Static assets + manifest.json
└── middleware.ts               # Security headers (X-Frame-Options, etc.)
```

## Architecture

### Payment Flow

```
Browser                    Server                     Stripe              Supabase
  │                          │                          │                    │
  ├─ POST /api/checkout ────>│                          │                    │
  │                          ├─ validate input          │                    │
  │                          ├─ lookup product/variant   │                    │
  │                          ├─ create session ────────>│                    │
  │                          │<─── session.url ─────────│                    │
  │<── redirect to Stripe ───│                          │                    │
  │                          │                          │                    │
  │──── pay on Stripe ──────────────────────────────────>│                    │
  │                          │                          │                    │
  │                          │<── webhook (session.completed) ──│            │
  │                          ├─ verify signature         │                    │
  │                          ├─ idempotency check ──────────────────────────>│
  │                          ├─ upsert customer ────────────────────────────>│
  │                          ├─ create order ───────────────────────────────>│
  │                          │                          │                    │
  │<── redirect /checkout/success                       │                    │
```

### Supabase Client Layers

| Client | File | Key | Use Case |
|--------|------|-----|----------|
| Browser | `lib/supabase/client.ts` | anon | Client Components |
| Server | `lib/supabase/server.ts` | anon (no session) | Server Components, Route Handlers |
| Admin | `lib/supabase/admin.ts` | service_role | Bypass RLS (webhooks, admin ops) |

### Database Schema

- **products** — id (uuid), slug, name, description, price_cents, currency
- **customers** — id (uuid), email (unique), name
- **orders** — id (uuid), stripe_session_id (unique), customer_id (FK), status, total_cents, items (jsonb), shipping_address (jsonb)

### Security

- Middleware injects `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`
- Stripe webhook signature verification before processing
- Input validation on all checkout-related endpoints
- Idempotent webhook handling (dedup by `stripe_session_id`)
- Secrets managed via environment variables, never hardcoded

### Content

Product data and page content are driven by JSON files under `content/`. No CMS — edit JSON directly.

## Getting Started

### Prerequisites

- Node.js 18+
- Supabase project with migrations applied
- Stripe account with webhook configured

### Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=

NEXT_PUBLIC_SITE_URL=
```

### Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### Database Setup

Run migrations against your Supabase project in order:

```bash
# In Supabase SQL Editor or via CLI
database/migrations/001_init.sql
database/migrations/002_orders.sql
database/seed.sql
```
