"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, CheckCircle2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCart } from "@/context/cart-context";
import { formatINR } from "@/data/catalog";

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotalInr,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [demoOrderPlaced, setDemoOrderPlaced] = useState(false);

  function handleDemoCheckout() {
    setDemoOrderPlaced(true);
    clearCart();
  }

  return (
    <Sheet
      open={isDrawerOpen}
      onOpenChange={(open) => {
        if (!open) {
          closeDrawer();
          setDemoOrderPlaced(false);
        }
      }}
    >
      <SheetContent
        side="right"
        className="flex w-full flex-col border-l border-gym-divider bg-gym-black text-gym-white sm:max-w-md"
      >
        <SheetHeader className="border-b border-white/10 pb-4">
          <SheetTitle className="font-display-italic text-2xl text-gym-white">
            YOUR BAG ({totalItems})
          </SheetTitle>
          <SheetDescription className="text-xs text-gym-muted">
            Demo cart — sample INR pricing for preview purposes.
          </SheetDescription>
        </SheetHeader>

        {demoOrderPlaced ? (
          <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
            <CheckCircle2 className="h-12 w-12 text-emerald-400" aria-hidden="true" />
            <h3 className="font-display-italic mt-4 text-2xl text-gym-white">
              DEMO ORDER RECORDED
            </h3>
            <p className="mt-2 text-sm text-gym-muted">
              No payment was collected or transmitted. Connect a real payment
              provider before going live.
            </p>
            <button
              type="button"
              onClick={() => {
                setDemoOrderPlaced(false);
                closeDrawer();
              }}
              className="mt-6 rounded-md bg-gym-red px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-gym-red-dark"
            >
              Continue Browsing
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
            <ShoppingBag className="h-12 w-12 text-gym-muted/60" aria-hidden="true" />
            <p className="mt-4 text-base font-medium text-gym-white">
              Your bag is empty
            </p>
            <p className="mt-1 text-sm text-gym-muted">
              Add compression tees, joggers, or accessories to test the cart.
            </p>
            <Link
              href="/shop"
              onClick={closeDrawer}
              className="mt-6 rounded-md bg-gym-red px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-gym-red-dark"
            >
              Browse Apparel
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto py-4">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="flex gap-3.5 rounded-lg border border-white/10 bg-gym-surface p-3"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={closeDrawer}
                    className="relative h-20 w-16 shrink-0 overflow-hidden rounded bg-[#181818]"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeDrawer}
                          className="text-sm font-medium text-gym-white hover:text-gym-red"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-gym-muted">
                          Size: {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.size)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="text-gym-muted transition-colors hover:text-gym-red"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded border border-white/15 bg-gym-black">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.quantity - 1
                            )
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center text-gym-muted hover:text-gym-white"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="min-w-6 text-center text-xs font-semibold text-gym-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.quantity + 1
                            )
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center text-gym-muted hover:text-gym-white"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-gym-white">
                        {formatINR(item.priceInr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gym-muted">Subtotal (Demo)</span>
                <span className="text-lg font-bold text-gym-white">
                  {formatINR(subtotalInr)}
                </span>
              </div>
              <p className="mt-1 text-xs text-gym-muted">
                Demo checkout only. No real payment is processed.
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleDemoCheckout}
                  className="w-full rounded-md bg-gym-red py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-gym-red-dark"
                >
                  Place Demo Order
                </button>
                <Link
                  href="/cart"
                  onClick={closeDrawer}
                  className="w-full rounded-md border border-white/20 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-gym-white transition-colors hover:border-white/40"
                >
                  View Full Cart Page
                </Link>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

