"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCart } from "@/context/cart-context";
import { ALL_PRODUCTS, formatINR } from "@/data/catalog";

export function SearchDialog() {
  const { isSearchOpen, closeSearch } = useCart();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_PRODUCTS.slice(0, 4);
    return ALL_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <Dialog
      open={isSearchOpen}
      onOpenChange={(open) => {
        if (!open) closeSearch();
      }}
    >
      <DialogContent className="max-h-[85dvh] w-[calc(100vw-2rem)] overflow-y-auto border-gym-divider bg-gym-surface text-gym-white sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display-italic text-2xl text-gym-white">
            SEARCH APPAREL
          </DialogTitle>
          <DialogDescription className="text-xs text-gym-muted">
            Search compression tees, joggers, and performance gear.
          </DialogDescription>
        </DialogHeader>

        <div className="relative mt-2">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gym-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by product or category..."
            autoFocus
            className="w-full rounded-md border border-white/15 bg-gym-black py-2.5 pl-9 pr-4 text-sm text-gym-white placeholder:text-gym-muted/70 focus:border-gym-red focus:outline-none"
          />
        </div>

        <div className="mt-3 max-h-72 space-y-2 overflow-y-auto">
          {results.length === 0 ? (
            <p className="py-6 text-center text-sm text-gym-muted">
              No matching products found.
            </p>
          ) : (
            results.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                onClick={closeSearch}
                className="flex items-center gap-3 rounded-md border border-white/5 bg-gym-black/60 p-2.5 transition-colors hover:border-gym-red/50"
              >
                <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded bg-[#181818]">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gym-white">
                    {product.name}
                  </p>
                  <p className="text-xs text-gym-muted">
                    {product.categoryLabel}
                  </p>
                </div>
                <span className="text-sm font-bold text-gym-white">
                  {formatINR(product.priceInr)}
                </span>
              </Link>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

