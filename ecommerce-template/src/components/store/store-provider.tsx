"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { products, type Product } from "@/lib/products";

export type CartLine = { productId: number; quantity: number };

type StoreContextValue = {
  cart: CartLine[];
  cartCount: number;
  subtotal: number;
  addToCart: (product: Product) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  resetCart: () => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("smart-cart") || "[]"));
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("smart-cart", JSON.stringify(cart));
  }, [cart, ready]);

  const subtotal = useMemo(
    () => cart.reduce((sum, line) => sum + (products.find((p) => p.id === line.productId)?.price || 0) * line.quantity, 0),
    [cart],
  );

  const addToCart = (product: Product) => {
    setCart((current) => {
      const existing = current.find((line) => line.productId === product.id);
      return existing
        ? current.map((line) => line.productId === product.id ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { productId: product.id, quantity: 1 }];
    });
    toast.success(`${product.name} added to cart`);
  };

  const updateQuantity = (productId: number, quantity: number) =>
    setCart((current) => current.map((line) => line.productId === productId ? { ...line, quantity: Math.max(1, quantity) } : line));

  const removeFromCart = (productId: number) => setCart((current) => current.filter((line) => line.productId !== productId));
  const resetCart = () => setCart([]);

  return (
    <StoreContext.Provider value={{
      cart,
      cartCount: cart.reduce((sum, line) => sum + line.quantity, 0),
      subtotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      resetCart,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used within StoreProvider");
  return value;
}
