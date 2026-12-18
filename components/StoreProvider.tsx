"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type CartLine = { id: string; qty: number };

type Store = {
  cart: CartLine[];
  wishlist: string[];
  cartCount: number;
  addToCart: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  ready: boolean;
  toggleWishlist: (id: string) => void;
  inWishlist: (id: string) => boolean;
  toast: string | null;
};

const StoreContext = createContext<Store | null>(null);
const KEY = "ife-store-v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
      if (Array.isArray(saved.cart)) setCart(saved.cart);
      if (Array.isArray(saved.wishlist)) setWishlist(saved.wishlist);
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify({ cart, wishlist }));
  }, [cart, wishlist, ready]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const addToCart = useCallback((id: string, qty = 1) => {
    setCart((c) => {
      const found = c.find((l) => l.id === id);
      return found ? c.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l)) : [...c, { id, qty }];
    });
    setToast("Added to cart");
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setCart((c) => c.map((l) => (l.id === id ? { ...l, qty: Math.max(1, Math.min(99, qty)) } : l)));
  }, []);
  const removeFromCart = useCallback((id: string) => {
    setCart((c) => c.filter((l) => l.id !== id));
    setToast("Removed from cart");
  }, []);
  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((w) => {
      const has = w.includes(id);
      setToast(has ? "Removed from wishlist" : "Saved to wishlist");
      return has ? w.filter((x) => x !== id) : [...w, id];
    });
  }, []);

  const value = useMemo<Store>(
    () => ({
      cart,
      wishlist,
      cartCount: cart.reduce((n, l) => n + l.qty, 0),
      addToCart,
      setQty,
      removeFromCart,
      clearCart,
      ready,
      toggleWishlist,
      inWishlist: (id) => wishlist.includes(id),
      toast,
    }),
    [cart, wishlist, addToCart, setQty, removeFromCart, clearCart, ready, toggleWishlist, toast]
  );

  return (
    <StoreContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center">
        {toast && (
          <div className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white shadow-lg">{toast}</div>
        )}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
