import { notFound } from 'next/navigation';
import productData from '@/content/products/trio-charge-station.json';
import type { Product } from '@/lib/types/product';
import { ProductGallery } from '@/components/product/product-gallery';
import { ProductInfo } from '@/components/product/product-info';
import { ProductPrice } from '@/components/product/product-price';
import { ProductPageClient } from './client';

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    if (slug !== productData.meta.slug) return { title: 'Not Found' };
    return {
      title: productData.meta.title,
      description: productData.meta.description,
    };
  });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== productData.meta.slug) notFound();

  const product = productData as unknown as Product;

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 md:py-16">
      <div className="grid md:grid-cols-2 gap-12">
        <ProductGallery productName={product.name} />
        <div>
          <ProductPrice priceInCents={product.price} />
          <ProductPageClient product={product} />
          <ProductInfo product={product} />
        </div>
      </div>
    </main>
  );
}
