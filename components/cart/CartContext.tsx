"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { products, type Product } from "@/data/products";

export type CartItem = {
  product: Product;
  quantity: number;
};

type StoredItem = {
  id: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isDrawerOpen: boolean;
  toastMessage: string | null;
  hydrated: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (productId: string, qty?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  getQuantity: (productId: string) => number;
};

const STORAGE_KEY = "cookonstay_takeaway_bag_v1";
const EMPTY_ITEMS: StoredItem[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cachedParsed: StoredItem[] = EMPTY_ITEMS;

function parseStored(raw: string | null): StoredItem[] {
  if (!raw) return EMPTY_ITEMS;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return EMPTY_ITEMS;
    return parsed.filter(
      (item): item is StoredItem =>
        typeof item === "object" &&
        item !== null &&
        typeof item.id === "string" &&
        typeof item.quantity === "number" &&
        item.quantity > 0 &&
        products.some((p) => p.id === item.id)
    );
  } catch {
    return EMPTY_ITEMS;
  }
}

function getSnapshot(): StoredItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedParsed = parseStored(raw);
    }
    return cachedParsed;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getServerSnapshot(): StoredItem[] {
  return EMPTY_ITEMS;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function writeStoredItems(next: StoredItem[]) {
  try {
    const raw = JSON.stringify(next);
    cachedRaw = raw;
    cachedParsed = next;
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    cachedParsed = next;
  }
  listeners.forEach((listener) => listener());
}

const subscribeHydration = () => () => {};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const storedItems = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  const hydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addItem = useCallback((productId: string, qty = 1) => {
    const product = products.find((p) => p.id === productId);
    if (!product || qty <= 0) return;

    const current = getSnapshot();
    const existing = current.find((item) => item.id === productId);
    const next = existing
      ? current.map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.min(item.quantity + qty, 50) }
            : item
        )
      : [...current, { id: productId, quantity: Math.min(qty, 50) }];

    writeStoredItems(next);
    setToastMessage(`Added ${product.name} to Takeaway Bag`);
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const current = getSnapshot();
    if (quantity <= 0) {
      writeStoredItems(current.filter((item) => item.id !== productId));
      return;
    }
    const exists = current.some((item) => item.id === productId);
    const next = exists
      ? current.map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.min(quantity, 50) }
            : item
        )
      : [...current, { id: productId, quantity: Math.min(quantity, 50) }];

    writeStoredItems(next);
  }, []);

  const removeItem = useCallback((productId: string) => {
    const current = getSnapshot();
    writeStoredItems(current.filter((item) => item.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    writeStoredItems(EMPTY_ITEMS);
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const items = useMemo<CartItem[]>(() => {
    return storedItems
      .map((stored) => {
        const product = products.find((p) => p.id === stored.id);
        return product ? { product, quantity: stored.quantity } : null;
      })
      .filter((entry): entry is CartItem => entry !== null);
  }, [storedItems]);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const getQuantity = useCallback(
    (productId: string) =>
      storedItems.find((item) => item.id === productId)?.quantity ?? 0,
    [storedItems]
  );

  const value = useMemo(
    () => ({
      items,
      totalItems,
      subtotal,
      isDrawerOpen,
      toastMessage,
      hydrated,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      getQuantity,
    }),
    [
      items,
      totalItems,
      subtotal,
      isDrawerOpen,
      toastMessage,
      hydrated,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      getQuantity,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
