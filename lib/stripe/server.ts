import Stripe from 'stripe'
import { env } from '@/lib/utils/env'

/**
 * Server-side Stripe instance.
 * Instantiated once and reused. Never import this in client-side code.
 */
export const stripe = new Stripe(env.stripeSecretKey(), {
  apiVersion: '2024-06-20',
  typescript: true,
})
