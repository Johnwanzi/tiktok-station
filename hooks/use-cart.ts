'use client';

import { useState, useCallback } from 'react';

interface CartState {
  productId: string;
  variantId: string;
  quantity: number;
}

export function useCart(defaultProductId: string, defaultVariantId: string) {
  const [cart, setCart] = useState<CartState>({
    productId: defaultProductId,
    variantId: defaultVariantId,
    quantity: 1,
  });

  const setVariant = useCallback((variantId: string) => {
    setCart((prev) => ({ ...prev, variantId }));
  }, []);

  const setQuantity = useCallback((quantity: number) => {
    setCart((prev) => ({ ...prev, quantity: Math.max(1, Math.min(10, quantity)) }));
  }, []);

  return { cart, setVariant, setQuantity };
}
