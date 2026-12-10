"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";

export interface CartItem {
  key: string; // Unique key combining product id + selected options
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  options?: string; // e.g., "Size L · 70% đường · Ít đá" or "Gói 500g · Xay pha phin"
  type: "drink" | "shop";
}

export interface PlacedOrder {
  orderCode: string;
  customerName: string;
  phone: string;
  deliveryMode: "delivery" | "pickup";
  address: string;
  note: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  createdAt: string;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  lastOrder: PlacedOrder | null;
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  placeOrder: (orderData: Omit<PlacedOrder, "orderCode" | "items" | "subtotal" | "shippingFee" | "total" | "createdAt">) => PlacedOrder;
  clearLastOrder: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const CART_STORAGE_KEY = "cuong_cafe_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<PlacedOrder | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore invalid localStorage data
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, hydrated]);

  const addItem = useCallback((newItem: Omit<CartItem, "quantity"> & { quantity?: number }) => {
    const qtyToAdd = newItem.quantity ?? 1;
    setItems((prev) => {
      const existing = prev.find((i) => i.key === newItem.key);
      if (existing) {
        return prev.map((i) =>
          i.key === newItem.key ? { ...i, quantity: i.quantity + qtyToAdd } : i
        );
      }
      return [...prev, { ...newItem, quantity: qtyToAdd }];
    });
    setIsCartOpen(true);
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, quantity } : i)));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const openCheckout = useCallback(() => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  }, []);

  const closeCheckout = useCallback(() => {
    setIsCheckoutOpen(false);
  }, []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const placeOrder = useCallback(
    (orderData: Omit<PlacedOrder, "orderCode" | "items" | "subtotal" | "shippingFee" | "total" | "createdAt">) => {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const orderCode = `CC-${randomNum}`;
      const shippingFee = orderData.deliveryMode === "pickup" || subtotal >= 200000 ? 0 : 20000;
      const order: PlacedOrder = {
        ...orderData,
        orderCode,
        items: [...items],
        subtotal,
        shippingFee,
        total: subtotal + shippingFee,
        createdAt: new Date().toLocaleString("vi-VN"),
      };
      setLastOrder(order);
      setItems([]);
      return order;
    },
    [items, subtotal]
  );

  const clearLastOrder = useCallback(() => setLastOrder(null), []);

  const value = useMemo(
    () => ({
      items,
      totalItems,
      subtotal,
      isCartOpen,
      isCheckoutOpen,
      lastOrder,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      openCart,
      closeCart,
      openCheckout,
      closeCheckout,
      placeOrder,
      clearLastOrder,
    }),
    [
      items,
      totalItems,
      subtotal,
      isCartOpen,
      isCheckoutOpen,
      lastOrder,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      openCart,
      closeCart,
      openCheckout,
      closeCheckout,
      placeOrder,
      clearLastOrder,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
