import type Stripe from 'stripe'
import { stripe } from '@/lib/stripe/server'
import { env } from '@/lib/utils/env'
import type { CheckoutInput, CheckoutSessionResponse } from '@/lib/types/checkout'

/**
 * Creates a Stripe Checkout Session from validated checkout input.
 *
 * Prices are expected in cents as integers (e.g. 4999 = $49.99).
 * The session stores product_id and variant_id per line item in metadata
 * so the webhook can reconstruct the order without a second Stripe call.
 *
 * Returns the hosted Checkout URL and the session ID.
 */
export async function createCheckoutSession(
  input: CheckoutInput
): Promise<CheckoutSessionResponse> {
  const siteUrl = env.siteUrl()

  const successUrl =
    input.success_url ?? `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`
  const cancelUrl = input.cancel_url ?? `${siteUrl}/checkout/cancel`

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] =
    input.line_items.map((item) => ({
      price_data: {
        currency: 'usd',
        unit_amount: item.unit_price, // cents
        product_data: {
          name: item.name,
          ...(item.image ? { images: [item.image] } : {}),
          metadata: {
            product_id: item.product_id,
            variant_id: item.variant_id,
          },
        },
      },
      quantity: item.quantity,
    }))

  // Encode line items into session metadata so the webhook can persist the order
  // without needing to retrieve line items from the Stripe API separately.
  // Stripe metadata values are strings with a 500-char limit per value.
  // For MVP (single product, 1-2 items) this is well within limits.
  const itemsMeta = JSON.stringify(
    input.line_items.map((item) => ({
      product_id: item.product_id,
      variant_id: item.variant_id,
      quantity: item.quantity,
      unit_price: item.unit_price,
      name: item.name,
    }))
  )

  const params: Stripe.Checkout.SessionCreateParams = {
    mode: 'payment',
    line_items: lineItems,
    success_url: successUrl,
    cancel_url: cancelUrl,
    shipping_address_collection: {
      allowed_countries: ['US', 'CA', 'GB', 'AU'],
    },
    metadata: {
      items: itemsMeta,
    },
  }

  if (input.customer_email) {
    params.customer_email = input.customer_email
  }

  const session = await stripe.checkout.sessions.create(params)

  if (!session.url) {
    throw new Error('Stripe did not return a checkout URL for the session')
  }

  return {
    url: session.url,
    session_id: session.id,
  }
}
