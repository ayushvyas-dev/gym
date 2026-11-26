"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Star } from "lucide-react";
import type { ApparelSize, Product } from "@/types/commerce";
import { formatINR } from "@/data/catalog";
import { useCart } from "@/context/cart-context";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  showSizeSelector?: boolean;
}

export function ProductCard({
  product,
  showSizeSelector = false,
}: ProductCardProps) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<ApparelSize>(
    product.sizes[1] ?? product.sizes[0] ?? "M"
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-gym-surface transition-colors hover:border-white/20 hover:bg-gym-surface-raised/60">
      {/* Product Image Area */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/4.4] w-full overflow-hidden bg-[#181818] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-gym-red"
      >
        {product.badge ? (
          <span
            className={cn(
              "absolute left-2.5 top-2.5 z-10 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white",
              product.badge === "NEW" ? "bg-gym-red" : "bg-gym-red-dark"
            )}
          >
            {product.badge}
          </span>
        ) : null}

        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      {/* Product Details */}
      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        <div>
          <Link
            href={`/products/${product.slug}`}
            className="line-clamp-1 text-sm font-medium text-gym-white transition-colors hover:text-gym-red focus-visible:outline-2 focus-visible:outline-gym-red"
          >
            {product.name}
          </Link>

          <div className="mt-1 flex items-center gap-1.5 text-xs">
            <Star
              className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
              aria-hidden="true"
            />
            <span className="font-semibold text-gym-white">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-gym-muted">({product.reviewCountLabel})</span>
          </div>

          {showSizeSelector && product.sizes.length > 0 ? (
            <div
              className="mt-2.5 flex flex-wrap gap-1"
              role="group"
              aria-label={`Select size for ${product.name}`}
            >
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "rounded border px-1.5 py-0.5 text-[10px] font-semibold transition-colors",
                    selectedSize === size
                      ? "border-gym-red bg-gym-red/15 text-gym-white"
                      : "border-white/10 text-gym-muted hover:border-white/30 hover:text-gym-white"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Price & Add-to-Cart */}
        <div className="mt-3.5 flex items-center justify-between gap-1.5">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
            <span className="text-sm font-bold text-gym-white sm:text-base">
              {formatINR(product.priceInr)}
            </span>
            {product.compareAtInr ? (
              <span className="text-[11px] text-gym-muted line-through">
                {formatINR(product.compareAtInr)}
              </span>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => addItem(product, selectedSize, 1)}
            aria-label={`Add ${product.name} (Size ${selectedSize}) to cart`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-gym-red text-white transition-colors hover:bg-gym-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gym-red"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

