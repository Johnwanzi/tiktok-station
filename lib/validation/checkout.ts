import { CheckoutInput } from '@/lib/types/checkout';

export function validateCheckoutInput(data: unknown): { valid: true; data: CheckoutInput } | { valid: false; error: string } {
  if (!data || typeof data !== 'object') {
    return { valid: false, error: 'Invalid request body' };
  }

  const input = data as Record<string, unknown>;

  if (!Array.isArray(input.line_items) || input.line_items.length === 0) {
    return { valid: false, error: 'line_items must be a non-empty array' };
  }

  for (const item of input.line_items) {
    if (!item.product_id || typeof item.product_id !== 'string') {
      return { valid: false, error: 'Each line item must have a product_id' };
    }
    if (!item.variant_id || typeof item.variant_id !== 'string') {
      return { valid: false, error: 'Each line item must have a variant_id' };
    }
    if (!item.quantity || typeof item.quantity !== 'number' || item.quantity < 1 || item.quantity > 10) {
      return { valid: false, error: 'Quantity must be between 1 and 10' };
    }
  }

  if (input.customer_email && typeof input.customer_email === 'string') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(input.customer_email)) {
      return { valid: false, error: 'Invalid email address' };
    }
  }

  return { valid: true, data: input as unknown as CheckoutInput };
}
