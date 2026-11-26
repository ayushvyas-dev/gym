"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/catalog";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];

  return (
    <section
      aria-label="Featured campaign"
      className="relative isolate w-full overflow-hidden bg-gym-black"
    >
      {/* Background Campaign Photography */}
      <div className="relative mx-auto min-h-[480px] max-w-[1440px] sm:min-h-[540px] lg:min-h-[580px]">
        <Image
          src={slide.image}
          alt={slide.imageAlt}
          fill
          priority
          sizes="(max-width: 1440px) 100vw, 1440px"
          className="object-cover object-right-top sm:object-center"
        />

        {/* Directional dark vignette for crisp left-side legibility on desktop and full-frame legibility on mobile */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/55 sm:bg-transparent sm:bg-gradient-to-r sm:from-[#080808] sm:via-[#080808]/80 sm:to-[#080808]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/35 to-[#080808]/45"
        />

        {/* Content Container */}
        <div className="relative z-10 mx-auto flex min-h-[460px] max-w-[1360px] flex-col justify-center px-4 py-12 sm:min-h-[540px] sm:px-6 sm:py-14 lg:min-h-[580px] lg:px-10">
          <div className="max-w-xl lg:max-w-[540px]">
            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gym-white/90 sm:mb-3 sm:text-sm sm:tracking-[0.22em]">
              {slide.eyebrow}
            </p>

            <h1 className="font-display-italic text-[40px] leading-[0.94] tracking-tight min-[380px]:text-5xl sm:text-6xl lg:text-[68px]">
              <span className="block text-gym-red">{slide.headlineRed}</span>
              <span className="block text-gym-white">{slide.headlineWhite}</span>
            </h1>

            <p className="mt-3.5 max-w-md text-xs font-semibold uppercase tracking-[0.15em] text-gym-white/85 sm:mt-4 sm:text-sm sm:tracking-[0.18em]">
              {slide.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-7">
              <Link
                href={slide.ctaHref}
                className="gym-cta-glow inline-flex min-h-[44px] items-center gap-2 rounded-md bg-gym-red px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-gym-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gym-red sm:px-7 sm:py-3.5 sm:text-sm"
              >
                <span>{slide.ctaLabel}</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {/* Mobile Slide Selector */}
              <div
                role="tablist"
                aria-label="Hero slide selector mobile"
                className="flex items-center gap-2 sm:hidden"
              >
                {HERO_SLIDES.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show slide ${item.indexLabel}`}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "font-display-italic min-h-[36px] min-w-[36px] rounded border px-2 text-xs transition-colors",
                        isActive
                          ? "border-gym-red bg-gym-red/20 text-gym-white"
                          : "border-white/15 bg-black/40 text-gym-muted"
                      )}
                    >
                      {item.indexLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right-edge Slide Indicators (01 / 02 / 03) */}
          <div
            role="tablist"
            aria-label="Hero slide selector"
            className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-3 sm:right-6 sm:flex lg:right-10"
          >
            {HERO_SLIDES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${item.indexLabel}`}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "font-display-italic text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gym-red",
                    isActive
                      ? "text-gym-white scale-110"
                      : "text-gym-muted/60 hover:text-gym-white/80"
                  )}
                >
                  {item.indexLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

