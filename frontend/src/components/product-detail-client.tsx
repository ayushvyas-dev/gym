"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, ShoppingCart, Star } from "lucide-react";
import type { ApparelSize, Product } from "@/types/commerce";
import { formatINR } from "@/data/catalog";
import { useCart } from "@/context/cart-context";
import { cn } from "@/lib/utils";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<ApparelSize>(
    product.sizes[1] ?? product.sizes[0] ?? "M"
  );

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gym-muted hover:text-gym-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to Shop</span>
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="relative aspect-[4/4.4] overflow-hidden rounded-lg border border-white/10 bg-[#181818] lg:col-span-6">
          {product.badge ? (
            <span
              className={cn(
                "absolute left-4 top-4 z-10 rounded px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white",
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
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gym-red">
            {product.categoryLabel}
          </p>
          <h1 className="font-display-italic mt-2 text-4xl text-gym-white sm:text-5xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-2 text-sm">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-gym-white">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-gym-muted">
              ({product.reviewCountLabel} demo reviews) • SKU: {product.sku}
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-gym-white">
              {formatINR(product.priceInr)}
            </span>
            {product.compareAtInr ? (
              <span className="text-base text-gym-muted line-through">
                {formatINR(product.compareAtInr)}
              </span>
            ) : null}
            <span className="text-xs text-gym-muted">(Sample demo price)</span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-gym-muted sm:text-base">
            {product.description}
          </p>

          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-gym-white">
              Select Size
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "min-w-12 rounded-md border px-3.5 py-2 text-xs font-bold uppercase transition-colors",
                    selectedSize === size
                      ? "border-gym-red bg-gym-red text-white"
                      : "border-white/15 bg-gym-surface text-gym-muted hover:border-white/35 hover:text-gym-white"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => addItem(product, selectedSize, 1)}
            className="gym-cta-glow mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md bg-gym-red px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-gym-red-dark sm:w-auto"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            <span>Add to Bag — {selectedSize}</span>
          </button>

          <ul className="mt-8 space-y-2 border-t border-white/10 pt-6 text-sm text-gym-muted">
            {product.features.map((feat) => (
              <li key={feat} className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-gym-red" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

