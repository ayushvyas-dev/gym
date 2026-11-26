"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Search,
  ShoppingCart,
  User,
} from "lucide-react";
import { GymarkLogo } from "@/components/gymark-logo";
import { useCart } from "@/context/cart-context";
import { CATEGORIES } from "@/data/catalog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Technology", href: "/technology" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { totalItems, openDrawer, openSearch } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-gym-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:h-[76px] lg:px-10">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-3">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger
              type="button"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-gym-white transition-colors hover:bg-gym-surface-raised focus-visible:outline-2 focus-visible:outline-gym-red lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-[85vw] max-w-[320px] overflow-y-auto border-r border-gym-divider bg-gym-black px-5 py-6 text-gym-white"
            >
              <SheetHeader className="border-b border-gym-divider pb-4">
                <SheetTitle className="text-left">
                  <GymarkLogo size="sm" />
                </SheetTitle>
              </SheetHeader>
              <nav
                aria-label="Mobile navigation"
                className="mt-6 flex flex-col gap-1"
              >
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                    pathname === "/"
                      ? "bg-gym-surface text-gym-white border-l-2 border-gym-red"
                      : "text-gym-muted hover:bg-gym-surface hover:text-gym-white"
                  )}
                >
                  Home
                </Link>
                <div className="px-3 py-2">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gym-muted">
                    Shop Categories
                  </p>
                  <div className="flex flex-col gap-1 pl-2">
                    <Link
                      href="/shop"
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-md px-2 py-1.5 text-sm text-gym-white hover:bg-gym-surface"
                    >
                      All Products
                    </Link>
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/shop?category=${cat.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="rounded-md px-2 py-1.5 text-sm text-gym-muted hover:bg-gym-surface hover:text-gym-white"
                      >
                        {cat.title}
                      </Link>
                    ))}
                  </div>
                </div>
                {NAV_LINKS.slice(1).map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                      pathname === link.href
                        ? "bg-gym-surface text-gym-white border-l-2 border-gym-red"
                        : "text-gym-muted hover:bg-gym-surface hover:text-gym-white"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 rounded-md border border-gym-divider px-3 py-2.5 text-sm font-medium text-gym-white hover:bg-gym-surface"
                >
                  Account (Demo)
                </Link>
              </nav>
            </SheetContent>
          </Sheet>

          <Link
            href="/"
            aria-label="GYMARK Home"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gym-red"
          >
            <GymarkLogo size="md" />
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          <Link
            href="/"
            className={cn(
              "relative py-2 text-sm font-medium transition-colors hover:text-gym-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gym-red",
              pathname === "/" ? "text-gym-white" : "text-gym-muted"
            )}
          >
            Home
            {pathname === "/" ? (
              <span className="absolute inset-x-0 bottom-0 h-[2px] bg-gym-red" />
            ) : null}
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger
              type="button"
              className={cn(
                "relative inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors hover:text-gym-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gym-red",
                pathname.startsWith("/shop")
                  ? "text-gym-white"
                  : "text-gym-muted"
              )}
            >
              <span>Shop</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-80" />
              {pathname.startsWith("/shop") ? (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-gym-red" />
              ) : null}
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="center"
              className="w-56 border-gym-divider bg-gym-surface text-gym-white"
            >
              <DropdownMenuItem
                render={<Link href="/shop" className="w-full cursor-pointer font-medium" />}
                className="focus:bg-gym-surface-raised"
              >
                All Apparel
              </DropdownMenuItem>
              {CATEGORIES.map((cat) => (
                <DropdownMenuItem
                  key={cat.slug}
                  render={
                    <Link
                      href={`/shop?category=${cat.slug}`}
                      className="w-full cursor-pointer text-gym-muted focus:text-gym-white"
                    />
                  }
                  className="focus:bg-gym-surface-raised"
                >
                  {cat.title}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {NAV_LINKS.slice(1).map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-2 text-sm font-medium transition-colors hover:text-gym-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gym-red",
                  active ? "text-gym-white" : "text-gym-muted"
                )}
              >
                {link.label}
                {active ? (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-gym-red" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Right: Search, Account, Cart */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search products"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-gym-white/90 transition-colors hover:bg-gym-surface-raised hover:text-gym-white focus-visible:outline-2 focus-visible:outline-gym-red"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          <Link
            href="/account"
            aria-label="Account"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-gym-white/90 transition-colors hover:bg-gym-surface-raised hover:text-gym-white focus-visible:outline-2 focus-visible:outline-gym-red"
          >
            <User className="h-[18px] w-[18px]" />
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open shopping cart, ${totalItems} items`}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-md text-gym-white/90 transition-colors hover:bg-gym-surface-raised hover:text-gym-white focus-visible:outline-2 focus-visible:outline-gym-red"
          >
            <ShoppingCart className="h-[18px] w-[18px]" />
            {totalItems > 0 ? (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gym-red px-1 text-[10px] font-bold leading-none text-white">
                {totalItems}
              </span>
            ) : null}
          </button>
        </div>
      </div>
    </header>
  );
}
