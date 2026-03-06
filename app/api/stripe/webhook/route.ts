import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe/server';
import { createOrder, getOrderBySessionId } from '@/lib/db/orders';
import { upsertCustomer } from '@/lib/db/customers';

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return NextResponse.json({ error: 'Missing stripe-signature' }, { status: 400 });
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;

    // Idempotency: check if order already exists
    const existing = await getOrderBySessionId(session.id);
    if (existing) {
      return NextResponse.json({ received: true, status: 'already_processed' });
    }

    const customerEmail = session.customer_details?.email || session.customer_email;
    let customerId = null;

    if (customerEmail) {
      const customer = await upsertCustomer(
        customerEmail,
        session.customer_details?.name || undefined
      );
      customerId = customer.id;
    }

    const metadata = session.metadata || {};

    // Reconstruct line items from session metadata
    let items;
    try {
      items = JSON.parse(metadata.items || '[]');
    } catch {
      items = [
        {
          product_id: 'unknown',
          variant_id: 'unknown',
          quantity: 1,
          unit_price: session.amount_total || 0,
          name: 'Unknown Product',
        },
      ];
    }

    await createOrder({
      stripe_session_id: session.id,
      customer_id: customerId,
      status: 'paid',
      total: session.amount_total || 0,
      currency: session.currency || 'usd',
      items,
      shipping_address: session.shipping_details ? {
        name: session.shipping_details.name || '',
        line1: session.shipping_details.address?.line1 || '',
        line2: session.shipping_details.address?.line2 || undefined,
        city: session.shipping_details.address?.city || '',
        state: session.shipping_details.address?.state || '',
        postal_code: session.shipping_details.address?.postal_code || '',
        country: session.shipping_details.address?.country || '',
      } : undefined,
      customer_email: customerEmail || undefined,
    });
  }

  return NextResponse.json({ received: true });
}
