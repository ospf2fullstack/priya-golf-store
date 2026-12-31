"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type CartContextValue = {
  count: number;
  addItem: (productName: string) => void;
  lastAdded: string | null;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const addItem = useCallback((productName: string) => {
    setCount((current) => current + 1);
    setLastAdded(productName);
  }, []);

  const value = useMemo(
    () => ({ count, addItem, lastAdded }),
    [count, addItem, lastAdded],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
