"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { formatINR } from "@/data/catalog";

export default function CartPage() {
  const {
    items,
    subtotalInr,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const [orderDone, setOrderDone] = useState(false);

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <span aria-hidden="true" className="mb-3 block h-[2px] w-7 bg-gym-red" />
      <h1 className="font-display-italic text-4xl text-gym-white sm:text-5xl">
        SHOPPING BAG
      </h1>
      <p className="mt-2 text-sm text-gym-muted">
        Demo cart with sample INR pricing. No real payment details are collected.
      </p>

      {orderDone ? (
        <div className="mt-10 rounded-lg border border-white/10 bg-gym-surface p-8 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
          <h2 className="font-display-italic mt-4 text-3xl text-gym-white">
            DEMO CHECKOUT COMPLETE
          </h2>
          <p className="mt-2 text-sm text-gym-muted">
            Your demo order was simulated locally. Connect a payment gateway
            before production launch.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-block rounded-md bg-gym-red px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-gym-red-dark"
          >
            Back to Shop
          </Link>
        </div>
      ) : items.length === 0 ? (
        <div className="mt-10 rounded-lg border border-white/10 bg-gym-surface p-10 text-center">
          <ShoppingBag className="mx-auto h-12 w-12 text-gym-muted/60" />
          <p className="mt-4 text-base font-medium text-gym-white">
            Your shopping bag is empty.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-block rounded-md bg-gym-red px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-gym-red-dark"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.size}`}
                className="flex gap-4 rounded-lg border border-white/10 bg-gym-surface p-4"
              >
                <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded bg-[#181818]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={`/products/${item.slug}`}
                        className="block truncate text-base font-medium text-gym-white hover:text-gym-red"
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
                      aria-label={`Remove ${item.name}`}
                      className="text-gym-muted hover:text-gym-red"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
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
                        aria-label="Decrease quantity"
                        className="inline-flex h-8 w-8 items-center justify-center text-gym-muted hover:text-gym-white"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-8 text-center text-sm font-semibold">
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
                        aria-label="Increase quantity"
                        className="inline-flex h-8 w-8 items-center justify-center text-gym-muted hover:text-gym-white"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="text-base font-bold text-gym-white">
                      {formatINR(item.priceInr * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-lg border border-white/10 bg-gym-surface p-6 lg:col-span-4">
            <h2 className="font-display-italic text-2xl text-gym-white">
              ORDER SUMMARY
            </h2>
            <div className="mt-4 space-y-2 border-b border-white/10 pb-4 text-sm">
              <div className="flex justify-between text-gym-muted">
                <span>Subtotal (Demo)</span>
                <span className="text-gym-white">{formatINR(subtotalInr)}</span>
              </div>
              <div className="flex justify-between text-gym-muted">
                <span>Shipping</span>
                <span className="text-gym-white">Free (Demo)</span>
              </div>
            </div>
            <div className="mt-4 flex justify-between text-base font-bold">
              <span>Total</span>
              <span>{formatINR(subtotalInr)}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setOrderDone(true);
                clearCart();
              }}
              className="mt-6 w-full rounded-md bg-gym-red py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-gym-red-dark"
            >
              Place Demo Order
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}

