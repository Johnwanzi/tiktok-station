import type { Product } from '@/lib/types/product'
import trioChargeStation from '@/content/products/trio-charge-station.json'

/**
 * MVP: products are imported statically from JSON files.
 * This works reliably in all deployment environments (Vercel, Docker, etc.)
 * without depending on fs or process.cwd().
 */
const products: Product[] = [trioChargeStation as unknown as Product]

export function getProduct(idOrSlug: string): Product | null {
  return products.find((p) => p.id === idOrSlug || p.meta.slug === idOrSlug) || null
}

export function getAllProducts(): Product[] {
  return products
}
