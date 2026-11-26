import type {
  CategoryTile,
  HeroSlide,
  Product,
} from "@/types/commerce";

/**
 * Configurable demo catalog data.
 * Note: Prices and review counts are sample design/demo data, not confirmed retail offers.
 */
export const ALL_PRODUCTS: Product[] = [
  {
    id: "gym-proflex-comp-tee",
    slug: "proflex-compression-tee",
    sku: "GM-CMP-001",
    name: "ProFlex Compression Tee",
    category: "compression-t-shirts",
    categoryLabel: "Compression T-Shirts",
    badge: "NEW",
    rating: 4.8,
    reviewCountLabel: "12k",
    priceInr: 1499,
    compareAtInr: 1999,
    image: "/images/product-proflex-black.jpg",
    imageAlt: "GYMARK ProFlex Compression Tee in matte black",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Second-skin 4-way stretch compression silhouette engineered to stabilize muscles and wick sweat under heavy sets.",
    features: [
      "210 GSM nylon-elastane compression knit",
      "Flatlock anti-chafe seams",
      "Targeted underarm mesh ventilation",
    ],
    isNewArrival: true,
    isBestSeller: true,
  },
  {
    id: "gym-corefit-perf-tee",
    slug: "corefit-performance-tee",
    sku: "GM-CMP-002",
    name: "CoreFit Performance Tee",
    category: "compression-t-shirts",
    categoryLabel: "Compression T-Shirts",
    badge: "NEW",
    rating: 4.7,
    reviewCountLabel: "8k",
    priceInr: 1299,
    compareAtInr: 1699,
    image: "/images/product-corefit-red.jpg",
    imageAlt: "GYMARK CoreFit Performance Tee in crimson red",
    sizes: ["S", "M", "L", "XL"],
    description:
      "High-output training tee in signature crimson with moisture-activated cooling yarns and sculpted athletic taper.",
    features: [
      "Quick-dry hydrophobic yarn blend",
      "Laser-perforated back spine panel",
      "Reflective chest emblem",
    ],
    isNewArrival: true,
  },
  {
    id: "gym-flexfit-sleeveless",
    slug: "flexfit-sleeveless-tee",
    sku: "GM-CMP-003",
    name: "FlexFit Sleeveless Tee",
    category: "compression-t-shirts",
    categoryLabel: "Compression T-Shirts",
    badge: "BESTSELLER",
    rating: 4.8,
    reviewCountLabel: "10k",
    priceInr: 1199,
    compareAtInr: 1699,
    image: "/images/product-flexfit-sleeveless.jpg",
    imageAlt: "GYMARK FlexFit Sleeveless Tee in black",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Unrestricted shoulder mobility tank cut for upper-body days, finished with reinforced collar binding.",
    features: [
      "Deep-cut ergonomic armholes",
      "4-way stretch recovery",
      "Anti-odor silver-ion treatment",
    ],
    isNewArrival: true,
    isBestSeller: true,
  },
  {
    id: "gym-athleisure-perf-tee",
    slug: "athleisure-performance-tee",
    sku: "GM-OVR-004",
    name: "Athleisure Performance Tee",
    category: "oversized-t-shirts",
    categoryLabel: "Oversized T-Shirts",
    badge: "NEW",
    rating: 4.7,
    reviewCountLabel: "6k",
    priceInr: 1399,
    compareAtInr: 1799,
    image: "/images/product-athleisure-white.jpg",
    imageAlt: "GYMARK Athleisure Performance Tee in off-white",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Structured heavyweight-feel performance tee built to transition seamlessly from gym floor to street.",
    features: [
      "Breathable cotton-modal performance blend",
      "Drop-shoulder athletic drape",
      "High-density chest emblem",
    ],
    isNewArrival: true,
  },
  {
    id: "gym-nextgen-perf-tee",
    slug: "nextgen-performance-tee",
    sku: "GM-CMP-005",
    name: "NextGen Performance Tee",
    category: "compression-t-shirts",
    categoryLabel: "Compression T-Shirts",
    rating: 4.7,
    reviewCountLabel: "9k",
    priceInr: 1299,
    image: "/images/product-corefit-red.jpg",
    imageAlt: "GYMARK NextGen Performance Tee in crimson red",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Zoned compression fit designed for high-intensity intervals and explosive conditioning sessions.",
    features: [
      "Sweat-wicking micro-channel knit",
      "Raglan sleeve construction",
      "Zero-fade reactive dye",
    ],
    isBestSeller: true,
  },
  {
    id: "gym-training-joggers",
    slug: "training-joggers",
    sku: "GM-JOG-006",
    name: "Training Joggers",
    category: "joggers",
    categoryLabel: "Joggers",
    rating: 4.7,
    reviewCountLabel: "7k",
    priceInr: 1699,
    image: "/images/product-training-joggers.jpg",
    imageAlt: "GYMARK Training Joggers in matte black",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Tapered athletic joggers with articulated knees, concealed zip pockets, and squat-proof stretch.",
    features: [
      "Dual YKK zip security pockets",
      "Gusseted crotch for deep squats",
      "Ankle rib cuffs with stretch",
    ],
    isBestSeller: true,
  },
];

export const NEW_ARRIVALS: Product[] = ALL_PRODUCTS.filter(
  (product) => product.isNewArrival
).slice(0, 4);

export const BEST_SELLERS: Product[] = ALL_PRODUCTS.filter(
  (product) => product.isBestSeller
).slice(0, 4);

export const CATEGORIES: CategoryTile[] = [
  {
    slug: "compression-t-shirts",
    title: "Compression T-Shirts",
    image: "/images/cat-compression.jpg",
    imageAlt: "Athlete wearing black compression t-shirt",
    iconName: "shirt",
  },
  {
    slug: "oversized-t-shirts",
    title: "Oversized T-Shirts",
    image: "/images/cat-oversized.jpg",
    imageAlt: "Athlete wearing oversized charcoal gym t-shirt",
    iconName: "oversized",
  },
  {
    slug: "gym-shorts",
    title: "Gym Shorts",
    image: "/images/cat-shorts.jpg",
    imageAlt: "Athlete wearing black athletic gym shorts",
    iconName: "shorts",
  },
  {
    slug: "joggers",
    title: "Joggers",
    image: "/images/cat-joggers.jpg",
    imageAlt: "Athlete wearing tapered black training joggers",
    iconName: "joggers",
  },
  {
    slug: "accessories",
    title: "Accessories",
    image: "/images/cat-accessories.jpg",
    imageAlt: "Matte black GYMARK gym shaker bottle",
    iconName: "shaker",
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "compression-series",
    indexLabel: "01",
    eyebrow: "TRAIN HARDER. LOOK STRONGER.",
    headlineRed: "GYMARK",
    headlineWhite: "COMPRESSION T-SHIRTS",
    subtitle: "ENGINEERED FOR PERFORMANCE. DESIGNED FOR YOU.",
    ctaLabel: "SHOP NOW",
    ctaHref: "/shop?category=compression-t-shirts",
    image: "/images/hero-athlete.jpg",
    imageAlt: "Athlete in dark industrial gym wearing GYMARK black compression t-shirt",
  },
  {
    id: "new-arrivals-drop",
    indexLabel: "02",
    eyebrow: "SEASON 04 // INDUSTRIAL SERIES",
    headlineRed: "COREFIT",
    headlineWhite: "PERFORMANCE DROP",
    subtitle: "FOUR-WAY STRETCH. SWEAT-ACTIVATED COOLING.",
    ctaLabel: "EXPLORE DROP",
    ctaHref: "/shop",
    image: "/images/hero-athlete.jpg",
    imageAlt: "GYMARK Season 04 performance apparel collection",
  },
  {
    id: "training-bottoms",
    indexLabel: "03",
    eyebrow: "BUILT FOR HEAVY SESSIONS",
    headlineRed: "APEX",
    headlineWhite: "TRAINING JOGGERS",
    subtitle: "ARTICULATED FIT. ZERO RESTRICTION.",
    ctaLabel: "SHOP BOTTOMS",
    ctaHref: "/shop?category=joggers",
    image: "/images/hero-athlete.jpg",
    imageAlt: "GYMARK training bottoms engineered for heavy lifts",
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
