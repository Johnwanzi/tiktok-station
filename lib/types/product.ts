export interface ProductVariant {
  id: string;
  color: string;
  color_hex: string;
  image: string;
  in_stock: boolean;
}

export interface ProductBenefit {
  title: string;
  body: string;
}

export interface ProductImages {
  hero: string;
  black: string;
  white: string;
  in_use: string;
}

export interface ProductSpecs {
  phone_pad_output: string;
  watch_slot_output: string;
  earbud_cradle_output: string;
  input: string;
  dimensions: string;
  weight: string;
  cable_included: boolean;
}

export interface ProductCompatibility {
  phones: string[];
  watches: string[];
  earbuds: string[];
}

export interface ProductMeta {
  title: string;
  description: string;
  slug: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  /** Price in cents (e.g. 4999 = $49.99) */
  price: number;
  currency: string;
  sku_prefix: string;
  images: ProductImages;
  variants: ProductVariant[];
  specs: ProductSpecs;
  compatibility: ProductCompatibility;
  benefits: ProductBenefit[];
  how_it_works: string[];
  meta: ProductMeta;
}
