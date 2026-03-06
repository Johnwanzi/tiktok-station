'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface BuyNowButtonProps {
  productId: string;
  variantId: string;
  quantity: number;
  price: number;
  productName: string;
}

export function BuyNowButton({ productId, variantId, quantity, price, productName }: BuyNowButtonProps) {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          line_items: [{
            product_id: productId,
            variant_id: variantId,
            quantity,
            unit_price: price,
            name: productName,
          }],
        }),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || 'Failed to start checkout');
      }
    } catch {
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button size="lg" onClick={handleClick} disabled={loading} className="w-full">
      {loading ? 'Redirecting...' : 'Buy Now'}
    </Button>
  );
}
