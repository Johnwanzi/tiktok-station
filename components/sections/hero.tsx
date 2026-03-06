import Link from 'next/link';
import productData from '@/content/products/trio-charge-station.json';
import { formatPrice } from '@/lib/utils/currency';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-medium text-blue-600 mb-3 tracking-wide uppercase">
              Trio Charge Station
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
              One station. Three devices.{' '}
              <span className="text-blue-600">Zero cable clutter.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg">
              Charge your phone, smartwatch, and earbuds simultaneously from a single USB-C cable.
              Place them down at night, wake up fully charged.
            </p>
            <div>
              <Link href={`/store/products/${productData.meta.slug}`}>
                <Button size="lg">
                  Buy Now — {formatPrice(productData.price)}
                </Button>
              </Link>
              <p className="text-sm text-gray-500 mt-3">
                Free US shipping · 30-day returns · USB-C cable included
              </p>
            </div>
          </div>
          <div className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center">
            <span className="text-gray-400 text-lg">Product Image</span>
          </div>
        </div>
      </div>
    </section>
  );
}
