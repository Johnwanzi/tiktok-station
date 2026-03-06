import { NextRequest, NextResponse } from 'next/server';
import { validateCheckoutInput } from '@/lib/validation/checkout';
import { getProduct } from '@/lib/db/products';
import { createCheckoutSession } from '@/lib/stripe/helpers';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = validateCheckoutInput(body);

    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const { line_items, customer_email } = validation.data;
    const item = line_items[0];

    const product = getProduct(item.product_id);
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const variant = product.variants.find((v) => v.id === item.variant_id);
    if (!variant) {
      return NextResponse.json({ error: 'Variant not found' }, { status: 404 });
    }

    const session = await createCheckoutSession({
      line_items: [{
        product_id: product.id,
        variant_id: variant.id,
        quantity: item.quantity,
        unit_price: product.price,
        name: `${product.name} - ${variant.color}`,
      }],
      customer_email,
    });

    return NextResponse.json({ url: session.url, session_id: session.session_id });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 });
  }
}
