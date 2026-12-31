"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import type { Category, Product } from "@/lib/catalog";
import { requestJson } from "@/lib/client-api";
import type { DemoUser } from "@/lib/demo-store";

interface CartEntry {
  productId: number;
  quantity: number;
}

export interface CartItem extends CartEntry {
  product: Product;
}

interface StoreContextValue {
  categories: Category[];
  products: Product[];
  catalogLoading: boolean;
  catalogError: string;
  productSearch: string;
  setProductSearch: (value: string) => void;
  cartItems: CartItem[];
  cartCount: number;
  cartError: string;
  cartReady: boolean;
  user: DemoUser | null;
  authLoading: boolean;
  authError: string;
  addToCart: (productId: number) => boolean;
  setCartQuantity: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  refreshSession: () => Promise<DemoUser | null>;
  signOut: () => Promise<void>;
}

const cartStorageKey = "lowkey-demo-cart";
const StoreContext = createContext<StoreContextValue | null>(null);

function parseSavedCart(value: unknown): CartEntry[] {
  if (!Array.isArray(value)) {
    throw new Error("Saved bag data is invalid.");
  }

  return value.map((entry) => {
    if (
      !entry ||
      typeof entry !== "object" ||
      Array.isArray(entry)
    ) {
      throw new Error("Saved bag data is invalid.");
    }
    const savedEntry = entry as Record<string, unknown>;
    if (
      !Number.isInteger(savedEntry.productId) ||
      !Number.isInteger(savedEntry.quantity) ||
      Number(savedEntry.productId) < 1 ||
      Number(savedEntry.quantity) < 1 ||
      Number(savedEntry.quantity) > 20
    ) {
      throw new Error("Saved bag data is invalid.");
    }
    return {
      productId: Number(savedEntry.productId),
      quantity: Number(savedEntry.quantity),
    };
  });
}

export function StoreProvider({ children }: PropsWithChildren) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState("");
  const [productSearch, setProductSearch] = useState("");
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartReady, setCartReady] = useState(false);
  const [cartError, setCartError] = useState("");
  const [user, setUser] = useState<DemoUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    let active = true;
    void Promise.all([
      requestJson<{ categories: Category[] }>("/api/categories"),
      requestJson<{ products: Product[] }>("/api/products"),
    ])
      .then(([categoryResult, productResult]) => {
        if (!active) return;
        setCategories(categoryResult.categories);
        setProducts(productResult.products);
      })
      .catch((error: unknown) => {
        if (active) {
          setCatalogError(
            error instanceof Error
              ? error.message
              : "The product catalogue could not be loaded.",
          );
        }
      })
      .finally(() => {
        if (active) setCatalogLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    void Promise.resolve()
      .then(() => {
        const saved = localStorage.getItem(cartStorageKey);
        return saved ? parseSavedCart(JSON.parse(saved) as unknown) : [];
      })
      .then((savedCart) => {
        if (active) setCart(savedCart);
      })
      .catch((error: unknown) => {
        if (active) {
          setCartError(
            error instanceof Error ? error.message : "Saved bag data could not be read.",
          );
          localStorage.removeItem(cartStorageKey);
        }
      })
      .finally(() => {
        if (active) setCartReady(true);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!cartReady) return;
    void Promise.resolve().then(() => {
      try {
        localStorage.setItem(cartStorageKey, JSON.stringify(cart));
      } catch {
        setCartError("Your bag could not be saved in this browser.");
      }
    });
  }, [cart, cartReady]);

  const refreshSession = useCallback(async () => {
    try {
      const result = await requestJson<{ user: DemoUser | null }>(
        "/api/auth/session",
        { cache: "no-store" },
      );
      setUser(result.user);
      setAuthError("");
      return result.user;
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : "Your session could not be checked.",
      );
      throw error;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    void requestJson<{ user: DemoUser | null }>("/api/auth/session", {
      cache: "no-store",
    })
      .then((result) => {
        if (!active) return;
        setUser(result.user);
        setAuthError("");
      })
      .catch((error: unknown) => {
        if (active) {
          setAuthError(
            error instanceof Error
              ? error.message
              : "Your session could not be checked.",
          );
        }
      })
      .finally(() => {
        if (active) setAuthLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const signOut = useCallback(async () => {
    await requestJson<{ success: boolean }>("/api/auth/sign-out", {
      method: "POST",
    });
    setUser(null);
    setAuthError("");
  }, []);

  const addToCart = useCallback(
    (productId: number) => {
      const product = products.find(
        (candidate) => candidate.id === productId && candidate.status === "active",
      );
      if (!product) {
        setCartError("That product is not available right now.");
        return false;
      }

      const existing = cart.find((entry) => entry.productId === productId);
      if (existing && existing.quantity >= 20) {
        setCartError("You can add up to 20 of each product.");
        return false;
      }
      setCartError("");
      setCart((current) =>
        existing
          ? current.map((entry) =>
              entry.productId === productId
                ? { ...entry, quantity: entry.quantity + 1 }
                : entry,
            )
          : [...current, { productId, quantity: 1 }],
      );
      return true;
    },
    [cart, products],
  );

  const setCartQuantity = useCallback((productId: number, quantity: number) => {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) return;
    setCart((current) =>
      current.map((entry) =>
        entry.productId === productId ? { ...entry, quantity } : entry,
      ),
    );
    setCartError("");
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart((current) => current.filter((entry) => entry.productId !== productId));
    setCartError("");
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setCartError("");
  }, []);

  const cartItems = useMemo(
    () =>
      cart.flatMap((entry) => {
        const product = products.find((candidate) => candidate.id === entry.productId);
        return product ? [{ ...entry, product }] : [];
      }),
    [cart, products],
  );
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  const value = useMemo<StoreContextValue>(
    () => ({
      categories,
      products,
      catalogLoading,
      catalogError,
      productSearch,
      setProductSearch,
      cartItems,
      cartCount,
      cartError,
      cartReady,
      user,
      authLoading,
      authError,
      addToCart,
      setCartQuantity,
      removeFromCart,
      clearCart,
      refreshSession,
      signOut,
    }),
    [
      categories,
      products,
      catalogLoading,
      catalogError,
      productSearch,
      cartItems,
      cartCount,
      cartError,
      cartReady,
      user,
      authLoading,
      authError,
      addToCart,
      setCartQuantity,
      removeFromCart,
      clearCart,
      refreshSession,
      signOut,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) {
    throw new Error("useStore must be used inside StoreProvider.");
  }
  return store;
}
