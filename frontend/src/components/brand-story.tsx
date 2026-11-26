import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function BrandStory() {
  return (
    <section
      aria-label="Our story"
      className="w-full border-y border-white/10 bg-[#0d0d0d]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Left Lifestyle Image */}
        <div className="relative min-h-[320px] sm:min-h-[400px] lg:col-span-6 lg:min-h-[440px]">
          <Image
            src="/images/brand-story.jpg"
            alt="Athlete training in a red-lit industrial gym wearing GYMARK apparel"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0d0d0d]/85 hidden lg:block"
          />
        </div>

        {/* Right Narrative Panel */}
        <div className="gym-noise-overlay flex flex-col justify-center px-6 py-12 sm:px-10 lg:col-span-6 lg:px-14 lg:py-16">
          <div className="mb-3 flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-7 bg-gym-red" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gym-white/85">
              Our Story
            </span>
          </div>

          <h2 className="font-display-italic text-4xl leading-[0.95] sm:text-5xl">
            <span className="block text-gym-white">MORE THAN A BRAND.</span>
            <span className="block text-gym-red">A FITNESS MOVEMENT.</span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-gym-muted sm:text-base">
            At Gymark, we believe in pushing limits. Our gear is crafted for
            those who never settle — designed with premium fabrics, built for
            performance, and made for the dreamers, the grinders, and the
            go-getters.
          </p>

          <div className="mt-7">
            <Link
              href="/about"
              className="gym-cta-glow inline-flex items-center gap-2 rounded-md bg-gym-red px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-gym-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gym-red"
            >
              <span>Know More</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

