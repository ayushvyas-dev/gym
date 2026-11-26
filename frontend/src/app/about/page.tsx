import React from "react";
import Link from "next/link";
import { BrandStory } from "@/components/brand-story";

export default function AboutPage() {
  return (
    <div>
      <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10">
        <span aria-hidden="true" className="mb-3 block h-[2px] w-7 bg-gym-red" />
        <h1 className="font-display-italic text-4xl text-gym-white sm:text-5xl">
          ABOUT GYMARK
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gym-muted sm:text-base">
          Born in the iron room, GYMARK engineers high-compression,
          sweat-wicking performance apparel for lifters and hybrid athletes who
          demand zero distractions under load.
        </p>
      </div>

      <BrandStory />

      <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10">
        <Link
          href="/shop"
          className="inline-flex items-center rounded-md bg-gym-red px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-gym-red-dark"
        >
          Shop the Collection
        </Link>
      </div>
    </div>
  );
}

