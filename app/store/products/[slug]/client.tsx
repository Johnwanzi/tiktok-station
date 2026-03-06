'use client';

import { useState } from 'react';
import type { Product } from '@/lib/types/product';
import { VariantSelector } from '@/components/product/variant-selector';
import { QuantitySelector } from '@/components/product/quantity-selector';
import { BuyNowButton } from '@/components/product/buy-now-button';
import { AddToCartButton } from '@/components/product/add-to-cart-button';

export function ProductPageClient({ product }: { product: Product }) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="mb-6">
      <VariantSelector variants={product.variants} selectedId={selectedVariant} onSelect={setSelectedVariant} />
      <QuantitySelector quantity={quantity} onChange={setQuantity} />
      <BuyNowButton
        productId={product.id}
        variantId={selectedVariant}
        quantity={quantity}
        price={product.price}
        productName={product.name}
      />
      <AddToCartButton />
    </div>
  );
}
