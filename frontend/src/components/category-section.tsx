import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import type { CategoryTile } from "@/types/commerce";

function CategoryGlyph({ name }: { name: CategoryTile["iconName"] }) {
  const cls = "h-7 w-7 text-white/85";
  switch (name) {
    case "shirt":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={cls} aria-hidden="true">
          <path d="M6 4l3-1.5a3 3 0 0 0 6 0L18 4l3 3.5-2.5 2-1.5-1.2V20H7V8.3L5.5 9.5 3 7.5 6 4z" />
        </svg>
      );
    case "oversized":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={cls} aria-hidden="true">
          <path d="M5 4.5L9 3a3 3 0 0 0 6 0l4 1.5 3 4-3 2-1.5-1V20.5h-11V9.5L5 10.5l-3-2 3-4z" />
        </svg>
      );
    case "shorts":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={cls} aria-hidden="true">
          <path d="M6 4h12l1.5 13-5.5.5-2-6.5-2 6.5L4.5 17 6 4z" />
          <path d="M6 7h12" />
        </svg>
      );
    case "joggers":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={cls} aria-hidden="true">
          <path d="M7 3h10l1 17h-4l-2-9-2 9H6L7 3z" />
        </svg>
      );
    case "shaker":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={cls} aria-hidden="true">
          <path d="M9 3h6v2l1.5 2v12a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2V7L9 5V3z" />
          <path d="M7.5 8h9" />
        </svg>
      );
  }
}

export function CategorySection() {
  return (
    <section
      aria-label="Shop by category"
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
            SHOP BY CATEGORY
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-gym-muted">
            Find your perfect fit.
          </p>
          <div className="mt-6">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-transparent px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gym-white transition-colors hover:border-gym-red hover:bg-gym-red/10 focus-visible:outline-2 focus-visible:outline-gym-red"
            >
              <span>Explore All</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right 5 Category Tiles (horizontal snap scroll on mobile, 5-col on desktop) */}
        <div className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-pl-4 px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0 lg:col-span-9 lg:grid-cols-5">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/shop?category=${category.slug}`}
              className="group relative flex aspect-[3/4.1] w-[160px] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-lg border border-white/10 bg-gym-surface transition-colors hover:border-gym-red/60 focus-visible:outline-2 focus-visible:outline-gym-red sm:w-auto"
            >
              <Image
                src={category.image}
                alt={category.imageAlt}
                fill
                sizes="(max-width: 640px) 170px, (max-width: 1024px) 33vw, 18vw"
                className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/15"
              />

              <div className="relative z-10 flex flex-col items-center px-3 pb-4 text-center">
                <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/50 backdrop-blur-sm transition-colors group-hover:border-gym-red/70">
                  <CategoryGlyph name={category.iconName} />
                </div>
                <span className="font-display-italic inline-flex items-center gap-1 text-sm leading-tight text-gym-white sm:text-base">
                  <span>{category.title}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-gym-white transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

