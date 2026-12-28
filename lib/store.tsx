"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { DEMO_DISCOUNT_CODES, PRODUCTS, Product } from "./data";

/* ------------------------------ Types ------------------------------ */

export interface CartItem {
  productId: string;
  qty: number;
  variant?: string;
}

export interface Order {
  id: string;
  email: string;
  customerName?: string;
  date: string;
  total: number;
  status: string;
  items: { name: string; qty: number; price: number }[];
  shippingMethod: string;
}

export interface SiteUser {
  name: string;
  email: string;
  role?: "customer" | "admin";
}

export interface SiteContent {
  announcements: string[];
  heroHeadline: string;
  email: string;
  phone: string;
  address: string;
  instagram: string;
}

export const DEFAULT_CONTENT: SiteContent = {
  announcements: [
    "Firstclass Racing — Your Complete Karting Superstore",
    "Discover Our Latest Karting Products",
    "New Arrivals and Racing Equipment",
    "Explore Our Karting and Motorsport Services",
  ],
  heroHeadline: "EVERYTHING YOU NEED TO RACE.",
  email: "sales@firstclassracing.com.au",
  phone: "1300 000 000",
  address: "Australia — workshop address TBC",
  instagram: "https://www.instagram.com/firstclass_racing/",
};

interface Toast {
  id: number;
  message: string;
}

interface StoreContextValue {
  /* cart */
  cart: CartItem[];
  addToCart: (productId: string, qty?: number, variant?: string) => void;
  removeFromCart: (productId: string, variant?: string) => void;
  setQty: (productId: string, qty: number, variant?: string) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  discountCode: string;
  applyDiscount: (code: string) => boolean;
  discount: number;
  shipping: number;
  setShipping: (n: number) => void;
  total: number;
  gstIncluded: number;
  /* wishlist */
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  /* ui */
  cartOpen: boolean;
  setCartOpen: (b: boolean) => void;
  quickView: Product | null;
  setQuickView: (p: Product | null) => void;
  toasts: Toast[];
  pushToast: (message: string) => void;
  /* orders + user */
  orders: Order[];
  placeOrder: (o: Order) => void;
  user: SiteUser | null;
  login: (u: SiteUser) => void;
  logout: () => void;
  /* site content */
  content: SiteContent;
  setContent: (c: SiteContent) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const load = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const save = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
};

/* ------------------------- Product overrides ------------------------- */
/* Admin edits/additions are stored in localStorage and merged over the
   static demo catalogue so the storefront reflects them immediately.   */

export interface ProductOverrides {
  extra: Product[];
  patches: Record<string, Partial<Product>>;
}

export const OVERRIDES_KEY = "fcr_products_override";

export function loadOverrides(): ProductOverrides {
  if (typeof window === "undefined") return { extra: [], patches: {} };
  return load<ProductOverrides>(OVERRIDES_KEY, { extra: [], patches: {} });
}

export function saveOverrides(o: ProductOverrides) {
  save(OVERRIDES_KEY, o);
  window.dispatchEvent(new Event("fcr-products-changed"));
}

export function useAllProducts(): Product[] {
  const [overrides, setOverrides] = useState<ProductOverrides>({ extra: [], patches: {} });
  useEffect(() => {
    const refresh = () => setOverrides(loadOverrides());
    refresh();
    window.addEventListener("fcr-products-changed", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("fcr-products-changed", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return useMemo(() => {
    const patched = PRODUCTS.map((p) =>
      overrides.patches[p.id] ? { ...p, ...overrides.patches[p.id] } : p
    );
    return [...overrides.extra, ...patched];
  }, [overrides]);
}

/* ------------------------------ Provider ------------------------------ */

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [discountCode, setDiscountCode] = useState("");
  const [shipping, setShipping] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [user, setUser] = useState<SiteUser | null>(null);
  const [content, setContentState] = useState<SiteContent>(DEFAULT_CONTENT);
  const toastId = useRef(0);

  useEffect(() => {
    setCart(load<CartItem[]>("fcr_cart", []));
    setWishlist(load<string[]>("fcr_wishlist", []));
    setOrders(load<Order[]>("fcr_orders", []));
    setUser(load<SiteUser | null>("fcr_user", null));
    setContentState(load<SiteContent>("fcr_content", DEFAULT_CONTENT));
  }, []);

  useEffect(() => save("fcr_cart", cart), [cart]);
  useEffect(() => save("fcr_wishlist", wishlist), [wishlist]);
  useEffect(() => save("fcr_orders", orders), [orders]);
  useEffect(() => save("fcr_user", user), [user]);
  useEffect(() => save("fcr_content", content), [content]);

  const pushToast = useCallback((message: string) => {
    const id = ++toastId.current;
    setToasts((t) => [...t, { id, message }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const addToCart = useCallback(
    (productId: string, qty = 1, variant?: string) => {
      setCart((prev) => {
        const existing = prev.find(
          (i) => i.productId === productId && i.variant === variant
        );
        if (existing) {
          return prev.map((i) =>
            i === existing ? { ...i, qty: i.qty + qty } : i
          );
        }
        return [...prev, { productId, qty, variant }];
      });
      pushToast("Added to cart");
      setCartOpen(true);
    },
    [pushToast]
  );

  const removeFromCart = useCallback((productId: string, variant?: string) => {
    setCart((prev) =>
      prev.filter((i) => !(i.productId === productId && i.variant === variant))
    );
  }, []);

  const setQty = useCallback((productId: string, qty: number, variant?: string) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((i) => !(i.productId === productId && i.variant === variant))
        : prev.map((i) =>
            i.productId === productId && i.variant === variant ? { ...i, qty } : i
          )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setDiscountCode("");
    setShipping(0);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const has = prev.includes(productId);
        pushToast(has ? "Removed from wishlist" : "Saved to wishlist");
        return has ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [pushToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const applyDiscount = useCallback(
    (code: string) => {
      const key = code.trim().toUpperCase();
      if (DEMO_DISCOUNT_CODES[key]) {
        setDiscountCode(key);
        pushToast(`Discount code ${key} applied`);
        return true;
      }
      pushToast("That discount code is not valid");
      return false;
    },
    [pushToast]
  );

  const placeOrder = useCallback((o: Order) => {
    setOrders((prev) => [o, ...prev]);
  }, []);

  const login = useCallback((u: SiteUser) => setUser(u), []);
  const logout = useCallback(() => setUser(null), []);
  const setContent = useCallback((c: SiteContent) => setContentState(c), []);

  const products = useAllProducts();
  const priceOf = useCallback(
    (id: string) => products.find((p) => p.id === id)?.price ?? 0,
    [products]
  );

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const subtotal = useMemo(
    () => cart.reduce((s, i) => s + priceOf(i.productId) * i.qty, 0),
    [cart, priceOf]
  );
  const discount = useMemo(() => {
    const rate = discountCode ? DEMO_DISCOUNT_CODES[discountCode] ?? 0 : 0;
    return subtotal * rate;
  }, [subtotal, discountCode]);
  const total = subtotal - discount + shipping;
  const gstIncluded = total / 11; // Australian GST = 1/11 of GST-inclusive price

  const value: StoreContextValue = {
    cart,
    addToCart,
    removeFromCart,
    setQty,
    clearCart,
    cartCount,
    subtotal,
    discountCode,
    applyDiscount,
    discount,
    shipping,
    setShipping,
    total,
    gstIncluded,
    wishlist,
    toggleWishlist,
    isWishlisted,
    cartOpen,
    setCartOpen,
    quickView,
    setQuickView,
    toasts,
    pushToast,
    orders,
    placeOrder,
    user,
    login,
    logout,
    content,
    setContent,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
