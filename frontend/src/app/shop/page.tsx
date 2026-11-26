import React, { Suspense } from "react";
import Link from "next/link";
import { ALL_PRODUCTS, CATEGORIES } from "@/data/catalog";
import { ProductCard } from "@/components/product-card";
import type { ProductCategorySlug } from "@/types/commerce";
import { cn } from "@/lib/utils";

interface ShopPageProps {
  searchParams: Promise<{ category?: string }>;
}

async function ShopCatalog({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const activeCategory = CATEGORIES.find((c) => c.slug === category)?.slug as
    | ProductCategorySlug
    | undefined;

  const filteredProducts = activeCategory
    ? ALL_PRODUCTS.filter((p) => p.category === activeCategory)
    : ALL_PRODUCTS;

  return (
    <>
      <div className="border-b border-white/10 pb-6">
        <span aria-hidden="true" className="mb-3 block h-[2px] w-7 bg-gym-red" />
        <h1 className="font-display-italic text-4xl text-gym-white sm:text-5xl">
          {activeCategory
            ? CATEGORIES.find((c) => c.slug === activeCategory)?.title ?? "SHOP"
            : "ALL PERFORMANCE GEAR"}
        </h1>
        <p className="mt-2 text-sm text-gym-muted">
          Demo catalog with sample INR pricing. Select your size and add items
          to your bag.
        </p>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/shop"
            className={cn(
              "rounded-md border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors",
              !activeCategory
                ? "border-gym-red bg-gym-red text-white"
                : "border-white/15 text-gym-muted hover:border-white/30 hover:text-gym-white"
            )}
          >
            All ({ALL_PRODUCTS.length})
          </Link>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop?category=${cat.slug}`}
              className={cn(
                "rounded-md border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors",
                activeCategory === cat.slug
                  ? "border-gym-red bg-gym-red text-white"
                  : "border-white/15 text-gym-muted hover:border-white/30 hover:text-gym-white"
              )}
            >
              {cat.title}
            </Link>
          ))}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-base text-gym-muted">
            No demo products in this category yet.
          </p>
          <Link
            href="/shop"
            className="mt-4 inline-block rounded-md bg-gym-red px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
          >
            View All Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 min-[340px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showSizeSelector
            />
          ))}
        </div>
      )}
    </>
  );
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  return (
    <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <Suspense
        fallback={
          <div className="py-16 text-sm text-gym-muted">
            Loading catalog...
          </div>
        }
      >
        <ShopCatalog searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
