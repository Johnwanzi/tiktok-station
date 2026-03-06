# Store Project Rules

## Current stage
This project is in MVP stage.

Focus on:
- product landing page
- product detail page
- checkout flow
- initial Stripe payment
- order persistence in Supabase
- release readiness

Avoid over-engineering.

## Stack
- Next.js App Router
- Tailwind CSS
- Supabase
- Stripe

## Agent boundaries
- product-planner works on content structure, product messaging, page structure, and offer planning
- landing-page-builder works on store pages, checkout UI, sections, layout, and shared UI
- store-backend works on API routes, Stripe integration, Supabase persistence, validation, and database changes
- qa-reviewer reviews the whole flow and comments first before patching

## File boundaries
- UI: app/(store), app/checkout, components, app/globals.css
- Backend: app/api, lib/supabase, lib/stripe, lib/db, lib/validation, database
- Content: content/products, content/pages, content/site.json

## Engineering principles
- keep folders shallow
- prefer simple maintainable files
- avoid premature abstraction
- keep payment flow explicit and easy to debug
- validate all checkout-related input
- keep webhook handling idempotent where possible
- never hardcode secrets

## UX priorities
- mobile-first
- visible CTA above the fold
- simple checkout
- clear shipping and returns information
- trust before payment

## Review priorities
- broken CTA
- broken checkout
- missing success/cancel flow
- missing trust pages
- confusing pricing
- mobile overflow