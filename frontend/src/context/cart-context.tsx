"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { ApparelSize, CartItem, Product } from "@/types/commerce";

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotalInr: number;
  isDrawerOpen: boolean;
  isSearchOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  addItem: (product: Product, size?: ApparelSize, quantity?: number) => void;
  updateQuantity: (productId: string, size: ApparelSize, quantity: number) => void;
  removeItem: (productId: string, size: ApparelSize) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "gymark_demo_cart_v1";
const CART_EVENT = "gymark-cart-change";

const DEFAULT_DEMO_ITEMS: CartItem[] = [
  {
    productId: "gym-proflex-comp-tee",
    slug: "proflex-compression-tee",
    name: "ProFlex Compression Tee",
    priceInr: 1499,
    image: "/images/product-proflex-black.jpg",
    size: "L",
    quantity: 1,
  },
];

let cachedRaw: string | null = null;
let cachedItems: CartItem[] = DEFAULT_DEMO_ITEMS;

function getCartSnapshot(): CartItem[] {
  if (typeof window === "undefined") return DEFAULT_DEMO_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return DEFAULT_DEMO_ITEMS;
    if (raw === cachedRaw) return cachedItems;
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      cachedRaw = raw;
      cachedItems = parsed as CartItem[];
      return cachedItems;
    }
  } catch {
    // Ignore storage/parse errors
  }
  return DEFAULT_DEMO_ITEMS;
}

function getServerSnapshot(): CartItem[] {
  return DEFAULT_DEMO_ITEMS;
}

function subscribeToCart(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function writeCart(nextItems: CartItem[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(nextItems);
    cachedRaw = raw;
    cachedItems = nextItems;
    window.localStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore storage errors
  }
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerSnapshot
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const addItem = useCallback(
    (product: Product, size?: ApparelSize, quantity = 1) => {
      const current = getCartSnapshot();
      const chosenSize = size ?? product.sizes[1] ?? product.sizes[0] ?? "M";
      const existingIndex = current.findIndex(
        (item) => item.productId === product.id && item.size === chosenSize
      );
      const next =
        existingIndex >= 0
          ? current.map((item, idx) =>
              idx === existingIndex
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          : [
              ...current,
              {
                productId: product.id,
                slug: product.slug,
                name: product.name,
                priceInr: product.priceInr,
                image: product.image,
                size: chosenSize,
                quantity,
              },
            ];
      writeCart(next);
      setIsDrawerOpen(true);
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: string, size: ApparelSize, quantity: number) => {
      const current = getCartSnapshot();
      const next =
        quantity <= 0
          ? current.filter(
              (item) => !(item.productId === productId && item.size === size)
            )
          : current.map((item) =>
              item.productId === productId && item.size === size
                ? { ...item, quantity }
                : item
            );
      writeCart(next);
    },
    []
  );

  const removeItem = useCallback((productId: string, size: ApparelSize) => {
    const current = getCartSnapshot();
    writeCart(
      current.filter(
        (item) => !(item.productId === productId && item.size === size)
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    writeCart([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotalInr = useMemo(
    () => items.reduce((sum, item) => sum + item.priceInr * item.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      subtotalInr,
      isDrawerOpen,
      isSearchOpen,
      openDrawer,
      closeDrawer,
      openSearch,
      closeSearch,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      totalItems,
      subtotalInr,
      isDrawerOpen,
      isSearchOpen,
      openDrawer,
      closeDrawer,
      openSearch,
      closeSearch,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
