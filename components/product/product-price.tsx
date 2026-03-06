import { formatPrice } from '@/lib/utils/currency';
import { Badge } from '@/components/ui/badge';

interface ProductPriceProps {
  priceInCents: number;
}

export function ProductPrice({ priceInCents }: ProductPriceProps) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="text-3xl font-bold text-gray-900">{formatPrice(priceInCents)}</span>
      <Badge variant="success">Free Shipping</Badge>
    </div>
  );
}
