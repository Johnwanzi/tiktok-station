import { createAdminSupabaseClient } from '@/lib/supabase/admin'
import type { Order, CreateOrderInput, OrderStatus } from '@/lib/types/order'

/**
 * Insert a new order row.
 * Caller is responsible for ensuring stripe_session_id uniqueness check first
 * (see getOrderBySessionId) to keep webhook handlers idempotent.
 */
export async function createOrder(input: CreateOrderInput): Promise<Order> {
  const supabase = createAdminSupabaseClient()

  const { data, error } = await supabase
    .from('orders')
    .insert({
      customer_id: input.customer_id ?? null,
      stripe_session_id: input.stripe_session_id,
      stripe_payment_intent_id: input.stripe_payment_intent_id ?? null,
      status: input.status,
      total_cents: input.total,
      currency: input.currency,
      items: input.items,
      shipping_address: input.shipping_address ?? null,
      customer_email: input.customer_email ?? null,
    })
    .select()
    .single()

  if (error) {
    console.error('[orders] createOrder failed:', error.message, {
      stripe_session_id: input.stripe_session_id,
    })
    throw new Error(`Failed to create order: ${error.message}`)
  }

  return dbRowToOrder(data)
}

/**
 * Look up an order by its Stripe Checkout Session ID.
 * Returns null if not found. Used by the webhook to prevent duplicate writes.
 */
export async function getOrderBySessionId(sessionId: string): Promise<Order | null> {
  const supabase = createAdminSupabaseClient()

  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('stripe_session_id', sessionId)
    .maybeSingle()

  if (error) {
    console.error('[orders] getOrderBySessionId failed:', error.message, { sessionId })
    throw new Error(`Failed to query order: ${error.message}`)
  }

  if (!data) return null

  return dbRowToOrder(data)
}

/**
 * Update the status (and optionally the payment intent ID) of an existing order.
 * Used by the webhook when a payment succeeds or fails.
 */
export async function updateOrderStatus(
  sessionId: string,
  status: OrderStatus,
  stripePaymentIntentId?: string
): Promise<void> {
  const supabase = createAdminSupabaseClient()

  const patch: Record<string, unknown> = {
    status,
    updated_at: new Date().toISOString(),
  }

  if (stripePaymentIntentId) {
    patch.stripe_payment_intent_id = stripePaymentIntentId
  }

  const { error } = await supabase
    .from('orders')
    .update(patch)
    .eq('stripe_session_id', sessionId)

  if (error) {
    console.error('[orders] updateOrderStatus failed:', error.message, { sessionId, status })
    throw new Error(`Failed to update order status: ${error.message}`)
  }
}

// ---------------------------------------------------------------------------
// Internal mapper — keeps DB column names out of the rest of the codebase
// ---------------------------------------------------------------------------

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function dbRowToOrder(row: any): Order {
  return {
    id: row.id,
    customer_id: row.customer_id,
    stripe_session_id: row.stripe_session_id,
    stripe_payment_intent_id: row.stripe_payment_intent_id,
    status: row.status as OrderStatus,
    total: row.total_cents,
    currency: row.currency,
    items: row.items,
    shipping_address: row.shipping_address,
    customer_email: row.customer_email,
    created_at: row.created_at,
    updated_at: row.updated_at,
  }
}
