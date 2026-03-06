import type { Product } from '@/lib/types/product';

interface ProductInfoProps {
  product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
      <p className="text-gray-600 mb-6">{product.description}</p>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 uppercase mb-3">Specifications</h3>
        <dl className="grid grid-cols-1 gap-2 text-sm">
          <div className="flex justify-between py-2 border-b border-gray-100">
            <dt className="text-gray-500">Phone Pad</dt>
            <dd className="text-gray-900">{product.specs.phone_pad_output}</dd>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <dt className="text-gray-500">Watch Slot</dt>
            <dd className="text-gray-900">{product.specs.watch_slot_output}</dd>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <dt className="text-gray-500">Earbud Cradle</dt>
            <dd className="text-gray-900">{product.specs.earbud_cradle_output}</dd>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <dt className="text-gray-500">Input</dt>
            <dd className="text-gray-900">{product.specs.input}</dd>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <dt className="text-gray-500">Dimensions</dt>
            <dd className="text-gray-900">{product.specs.dimensions}</dd>
          </div>
          <div className="flex justify-between py-2">
            <dt className="text-gray-500">Weight</dt>
            <dd className="text-gray-900">{product.specs.weight}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
