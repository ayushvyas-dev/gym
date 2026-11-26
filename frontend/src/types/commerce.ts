export type ProductBadge = "NEW" | "BESTSELLER";

export type ProductCategorySlug =
  | "compression-t-shirts"
  | "oversized-t-shirts"
  | "gym-shorts"
  | "joggers"
  | "accessories";

export type ApparelSize = "S" | "M" | "L" | "XL" | "XXL" | "ONE SIZE";

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: ProductCategorySlug;
  categoryLabel: string;
  badge?: ProductBadge;
  rating: number;
  reviewCountLabel: string;
  /** Configurable demo price in INR */
  priceInr: number;
  /** Configurable demo compare-at price in INR */
  compareAtInr?: number;
  image: string;
  imageAlt: string;
  sizes: ApparelSize[];
  description: string;
  features: string[];
  isNewArrival?: boolean;
  isBestSeller?: boolean;
}

export interface CategoryTile {
  slug: ProductCategorySlug;
  title: string;
  image: string;
  imageAlt: string;
  iconName: "shirt" | "oversized" | "shorts" | "joggers" | "shaker";
}

export interface HeroSlide {
  id: string;
  indexLabel: string;
  eyebrow: string;
  headlineRed: string;
  headlineWhite: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  priceInr: number;
  image: string;
  size: ApparelSize;
  quantity: number;
}

