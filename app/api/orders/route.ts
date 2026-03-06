import { NextRequest, NextResponse } from 'next/server';
import { validateOrderQuery } from '@/lib/validation/order';
import { getOrderBySessionId } from '@/lib/db/orders';

export async function GET(request: NextRequest) {
  try {
    const validation = validateOrderQuery(request.nextUrl.searchParams);

    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const order = await getOrderBySessionId(validation.session_id);

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    return NextResponse.json({ order });
  } catch (error) {
    console.error('Order query error:', error);
    return NextResponse.json({ error: 'Failed to fetch order' }, { status: 500 });
  }
}
