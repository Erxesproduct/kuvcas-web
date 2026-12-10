"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CartItem, Product, ProductVariant, SavedOrder } from "./types";
import { catalog, getEffectivePricing } from "./catalog";

interface StoreContextValue {
  cart: CartItem[];
  wishlist: number[];
  orders: SavedOrder[];
  cartOpen: boolean;
  searchOpen: boolean;
  cartCount: number;
  subtotal: number;
  defaultDeliveryFee: number;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number, variant?: ProductVariant) => void;
  updateQuantity: (productId: number, quantity: number, variantId?: string) => void;
  removeFromCart: (productId: number, variantId?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
  saveOrder: (order: SavedOrder) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = "kuvcas_cart_v1";
const WISHLIST_KEY = "kuvcas_wishlist_v1";
const ORDERS_KEY = "kuvcas_orders_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [orders, setOrders] = useState<SavedOrder[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const savedCart = localStorage.getItem(CART_KEY);
        if (savedCart) {
          const parsed = JSON.parse(savedCart);
          if (Array.isArray(parsed)) setCart(parsed);
        }
        const savedWishlist = localStorage.getItem(WISHLIST_KEY);
        if (savedWishlist) {
          const parsed = JSON.parse(savedWishlist);
          if (Array.isArray(parsed)) {
            setWishlist(parsed.map(Number).filter(Number.isFinite));
          }
        }
        const savedOrders = localStorage.getItem(ORDERS_KEY);
        if (savedOrders) {
          const parsed = JSON.parse(savedOrders);
          if (Array.isArray(parsed)) setOrders(parsed);
        }
      } catch {
        // Ignore storage errors
      }
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {}
  }, [orders, hydrated]);

  const addToCart = useCallback(
    (product: Product, quantity = 1, variant?: ProductVariant) => {
      const pricing = getEffectivePricing(variant ?? product);
      if (pricing.currentPrice === null) return;

      const variantId = variant?.id;
      const variantLabel = variant?.options
        .map((o) => o.value)
        .join(" / ");

      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === product.id && item.variantId === variantId
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
          return next;
        }
        return [
          ...prev,
          {
            productId: product.id,
            variantId,
            variantLabel,
            name: product.name,
            image: variant?.image || product.thumbnail,
            unitPrice: pricing.currentPrice!,
            originalPrice: pricing.originalPrice,
            quantity,
          },
        ];
      });
      setCartOpen(true);
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: number, quantity: number, variantId?: string) => {
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter(
            (item) => !(item.productId === productId && item.variantId === variantId)
          )
        );
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity }
            : item
        )
      );
    },
    []
  );

  const removeFromCart = useCallback((productId: number, variantId?: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      )
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: number) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: number) => wishlist.includes(productId),
    [wishlist]
  );

  const saveOrder = useCallback((order: SavedOrder) => {
    setOrders((prev) => [order, ...prev].slice(0, 20));
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );
  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );
  const defaultDeliveryFee = catalog.shop.deliveryFee || 9000;

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      orders,
      cartOpen,
      searchOpen,
      cartCount,
      subtotal,
      defaultDeliveryFee,
      setCartOpen,
      setSearchOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      saveOrder,
    }),
    [
      cart,
      wishlist,
      orders,
      cartOpen,
      searchOpen,
      cartCount,
      subtotal,
      defaultDeliveryFee,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      saveOrder,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
