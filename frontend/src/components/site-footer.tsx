import React from "react";
import Link from "next/link";
import { GymarkLogo } from "@/components/gymark-logo";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const CUSTOMER_CARE_LINKS = [
  { label: "FAQs", href: "/contact#faqs" },
  { label: "Shipping Policy", href: "/contact#shipping" },
  { label: "Return Policy", href: "/contact#returns" },
  { label: "Track Order", href: "/account" },
];

const PAYMENT_MARKS = ["VISA", "Mastercard", "UPI", "Apple Pay", "G Pay"];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-gym-black text-gym-white">
      <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand Mark */}
          <div className="col-span-2 lg:col-span-3">
            <Link href="/" aria-label="GYMARK Home" className="inline-block">
              <GymarkLogo size="lg" stacked />
            </Link>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-gym-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-gym-muted">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-gym-white focus-visible:outline-2 focus-visible:outline-gym-red"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Customer Care */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-gym-white">
              Customer Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-gym-muted">
              {CUSTOMER_CARE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-gym-white focus-visible:outline-2 focus-visible:outline-gym-red"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect With Us */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-gym-white">
              Connect With Us
            </h3>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GYMARK on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-gym-surface text-gym-muted transition-colors hover:border-gym-red hover:text-gym-white"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GYMARK on YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-gym-surface text-gym-muted transition-colors hover:border-gym-red hover:text-gym-white"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4" aria-hidden="true">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GYMARK on Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-gym-surface text-gym-muted transition-colors hover:border-gym-red hover:text-gym-white"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GYMARK on X"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-gym-surface text-xs font-bold text-gym-muted transition-colors hover:border-gym-red hover:text-gym-white"
              >
                𝕏
              </a>
            </div>
          </div>

          {/* Column 5: Brand Tagline */}
          <div className="col-span-2 flex flex-col justify-start sm:col-span-1 lg:col-span-3 lg:items-end lg:text-right">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gym-white/90">
              TRAIN HARDER.
              <br />
              LIVE STRONGER.
            </p>
            <span
              aria-hidden="true"
              className="mt-3 h-[2px] w-16 bg-gym-red"
            />
          </div>
        </div>

        {/* Bottom Copyright & Payment Marks */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-gym-muted">
            © 2026 Gymark. All rights reserved. Demo storefront — sample catalog &amp; pricing.
          </p>
          <div
            aria-label="Supported payment methods"
            className="flex flex-wrap items-center gap-2"
          >
            {PAYMENT_MARKS.map((mark) => (
              <span
                key={mark}
                className="rounded border border-white/15 bg-gym-surface px-2.5 py-1 text-[10px] font-bold tracking-wider text-gym-white/85"
              >
                {mark}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
