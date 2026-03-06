'use client';

interface QuantitySelectorProps {
  quantity: number;
  onChange: (quantity: number) => void;
  max?: number;
}

export function QuantitySelector({ quantity, onChange, max = 10 }: QuantitySelectorProps) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="text-sm font-medium text-gray-700">Qty:</span>
      <div className="flex items-center border border-gray-300 rounded-lg">
        <button
          onClick={() => onChange(Math.max(1, quantity - 1))}
          className="px-3 py-2 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
          disabled={quantity <= 1}
        >
          −
        </button>
        <span className="px-4 py-2 text-gray-900 font-medium min-w-[2rem] text-center">{quantity}</span>
        <button
          onClick={() => onChange(Math.min(max, quantity + 1))}
          className="px-3 py-2 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
          disabled={quantity >= max}
        >
          +
        </button>
      </div>
    </div>
  );
}
