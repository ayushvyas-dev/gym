import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/types/commerce";
import { ProductCard } from "@/components/product-card";

interface ProductSectionProps {
  id?: string;
  title: string;
  description: string;
  viewAllHref: string;
  products: Product[];
  showSizeSelector?: boolean;
}

export function ProductSection({
  id,
  title,
  description,
  viewAllHref,
  products,
  showSizeSelector = false,
}: ProductSectionProps) {
  return (
    <section
      id={id}
      className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">
        {/* Left Intro Column */}
        <div className="flex flex-col justify-start lg:col-span-3">
          <span
            aria-hidden="true"
            className="mb-3 h-[2px] w-7 bg-gym-red"
          />
          <h2 className="font-display-italic text-3xl leading-none text-gym-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-gym-muted">
            {description}
          </p>
          <div className="mt-6">
            <Link
              href={viewAllHref}
              className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-transparent px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gym-white transition-colors hover:border-gym-red hover:bg-gym-red/10 focus-visible:outline-2 focus-visible:outline-gym-red"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right 4-Column Product Grid */}
        <div className="grid grid-cols-1 gap-3.5 min-[340px]:grid-cols-2 sm:gap-4 lg:col-span-9 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showSizeSelector={showSizeSelector}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

