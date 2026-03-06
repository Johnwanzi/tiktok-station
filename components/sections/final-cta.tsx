import Link from 'next/link';
import productData from '@/content/products/trio-charge-station.json';
import { formatPrice } from '@/lib/utils/currency';
import { Button } from '@/components/ui/button';

export function FinalCta() {
  return (
    <section className="bg-gray-900 py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-3">
          Simplify your charging setup
        </h2>
        <p className="text-gray-300 mb-2 max-w-lg mx-auto">
          One station for your phone, watch, and earbuds. One cable. Done.
        </p>
        <p className="text-gray-400 text-sm mb-8">
          {formatPrice(productData.price)} · Free shipping · 30-day money-back guarantee
        </p>
        <Link href={`/store/products/${productData.meta.slug}`}>
          <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
            Buy Now — {formatPrice(productData.price)}
          </Button>
        </Link>
        <p className="text-gray-500 text-xs mt-4">
          Secure checkout · Usually ships in 1-2 business days
        </p>
      </div>
    </section>
  );
}
