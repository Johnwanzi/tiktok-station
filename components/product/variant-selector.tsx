'use client';

import type { ProductVariant } from '@/lib/types/product';

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function VariantSelector({ variants, selectedId, onSelect }: VariantSelectorProps) {
  return (
    <div className="mb-4">
      <p className="text-sm font-medium text-gray-700 mb-2">
        Color: {variants.find((v) => v.id === selectedId)?.color}
      </p>
      <div className="flex gap-3">
        {variants.map((variant) => (
          <button
            key={variant.id}
            onClick={() => onSelect(variant.id)}
            className={`w-10 h-10 rounded-full border-2 transition-all ${selectedId === variant.id ? 'border-blue-600 ring-2 ring-blue-200' : 'border-gray-300'}`}
            style={{ backgroundColor: variant.color_hex }}
            title={variant.color}
            aria-label={variant.color}
          />
        ))}
      </div>
    </div>
  );
}
