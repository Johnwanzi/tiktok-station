import { formatPrice } from '@/lib/utils/currency';

interface CheckoutSummaryProps {
  productName: string;
  variantName: string;
  quantity: number;
  unitPrice: number;
}

export function CheckoutSummary({ productName, variantName, quantity, unitPrice }: CheckoutSummaryProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">{productName}</span>
          <span className="text-gray-900">{formatPrice(unitPrice)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Variant</span>
          <span className="text-gray-900">{variantName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Quantity</span>
          <span className="text-gray-900">{quantity}</span>
        </div>
        <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between font-semibold">
          <span>Total</span>
          <span>{formatPrice(unitPrice * quantity)}</span>
        </div>
      </div>
    </div>
  );
}
