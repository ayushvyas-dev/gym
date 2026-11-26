import React from "react";
import { HeroSection } from "@/components/hero-section";
import { BenefitsBar } from "@/components/benefits-bar";
import { ProductSection } from "@/components/product-section";
import { CategorySection } from "@/components/category-section";
import { BrandStory } from "@/components/brand-story";
import { Newsletter } from "@/components/newsletter";
import { BEST_SELLERS, NEW_ARRIVALS } from "@/data/catalog";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <BenefitsBar />

      <ProductSection
        id="new-arrivals"
        title="NEW ARRIVALS"
        description="Upgrade your gym wardrobe with the latest drops."
        viewAllHref="/shop"
        products={NEW_ARRIVALS}
      />

      <CategorySection />

      <BrandStory />

      <ProductSection
        id="best-sellers"
        title="BEST SELLERS"
        description="Loved by athletes. Trusted by fitness enthusiasts."
        viewAllHref="/shop"
        products={BEST_SELLERS}
      />

      <Newsletter />
    </>
  );
}
