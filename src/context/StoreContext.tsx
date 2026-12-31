import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import productsJson from '../data/products.json';
import { STORE_CONFIG } from '../config/store';
import type { CartItem, Product } from '../types/store';

const CART_STORAGE_KEY = 'siara_store_cart_v1';
const WISHLIST_STORAGE_KEY = 'siara_store_wishlist_v1';

const ALL_PRODUCTS = productsJson as Product[];

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  wishlistCount: number;
  cartSubtotal: number;
  shippingFee: number;
  cartTotal: number;
  toast: ToastMessage | null;
  getProductById: (id: string) => Product | undefined;
  getProductBySlug: (slug: string) => Product | undefined;
  addToCart: (productId: string, size: string, color: string, quantity?: number) => void;
  updateCartQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  showToast: (text: string) => void;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const stored = readStorage<CartItem[]>(CART_STORAGE_KEY, []);
    return Array.isArray(stored)
      ? stored.filter(
          (item) =>
            item &&
            typeof item.productId === 'string' &&
            typeof item.size === 'string' &&
            typeof item.color === 'string' &&
            typeof item.quantity === 'number' &&
            item.quantity > 0 &&
            ALL_PRODUCTS.some((p) => p.id === item.productId)
        )
      : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const stored = readStorage<string[]>(WISHLIST_STORAGE_KEY, []);
    return Array.isArray(stored)
      ? stored.filter((id) => typeof id === 'string' && ALL_PRODUCTS.some((p) => p.id === id))
      : [];
  });

  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((text: string) => {
    setToast({ id: Date.now(), text });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const getProductById = useCallback(
    (id: string) => ALL_PRODUCTS.find((p) => p.id === id),
    []
  );

  const getProductBySlug = useCallback(
    (slug: string) => ALL_PRODUCTS.find((p) => p.slug === slug),
    []
  );

  const addToCart = useCallback(
    (productId: string, size: string, color: string, quantity = 1) => {
      const product = ALL_PRODUCTS.find((p) => p.id === productId);
      if (!product) return;

      setCart((prev) => {
        const index = prev.findIndex(
          (item) => item.productId === productId && item.size === size && item.color === color
        );
        if (index > -1) {
          const updated = [...prev];
          updated[index] = {
            ...updated[index],
            quantity: Math.min(20, updated[index].quantity + quantity),
          };
          return updated;
        }
        return [...prev, { productId, size, color, quantity: Math.min(20, quantity) }];
      });

      showToast(`Added ${product.name} (${size}) to your bag`);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback(
    (productId: string, size: string, color: string, quantity: number) => {
      setCart((prev) => {
        if (quantity <= 0) {
          return prev.filter(
            (item) => !(item.productId === productId && item.size === size && item.color === color)
          );
        }
        return prev.map((item) =>
          item.productId === productId && item.size === size && item.color === color
            ? { ...item, quantity: Math.min(20, quantity) }
            : item
        );
      });
    },
    []
  );

  const removeFromCart = useCallback(
    (productId: string, size: string, color: string) => {
      setCart((prev) =>
        prev.filter(
          (item) => !(item.productId === productId && item.size === size && item.color === color)
        )
      );
      showToast('Removed item from your bag');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = ALL_PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        if (prev.includes(productId)) {
          if (product) showToast(`Removed ${product.name} from wishlist`);
          return prev.filter((id) => id !== productId);
        }
        if (product) showToast(`Saved ${product.name} to wishlist`);
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const wishlistCount = wishlist.length;

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = ALL_PRODUCTS.find((p) => p.id === item.productId);
        return product ? sum + product.price * item.quantity : sum;
      }, 0),
    [cart]
  );

  const shippingFee = useMemo(() => {
    if (cartSubtotal === 0) return 0;
    return cartSubtotal >= STORE_CONFIG.freeShippingThreshold ? 0 : STORE_CONFIG.shippingFee;
  }, [cartSubtotal]);

  const cartTotal = cartSubtotal + shippingFee;

  const value = useMemo<StoreContextValue>(
    () => ({
      products: ALL_PRODUCTS,
      cart,
      wishlist,
      cartCount,
      wishlistCount,
      cartSubtotal,
      shippingFee,
      cartTotal,
      toast,
      getProductById,
      getProductBySlug,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
      showToast,
      dismissToast,
    }),
    [
      cart,
      wishlist,
      cartCount,
      wishlistCount,
      cartSubtotal,
      shippingFee,
      cartTotal,
      toast,
      getProductById,
      getProductBySlug,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
      showToast,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
