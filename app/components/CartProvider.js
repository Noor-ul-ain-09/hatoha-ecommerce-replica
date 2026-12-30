
"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const KEY = "hatoha-demo-cart";

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setItems(JSON.parse(localStorage.getItem(KEY) || "[]"));
    } catch {
      setItems([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      localStorage.setItem(KEY, JSON.stringify(items));
    }
  }, [items, ready]);

  const value = useMemo(() => ({
    items,

    addItem(product, quantity = 1) {
      setItems(current => {
        const found = current.find(item => item.id === product.id);

        return found
          ? current.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          : [
              ...current,
              {
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity
              }
            ];
      });
    },

    updateQuantity(id, quantity) {
      setItems(current =>
        current.map(item =>
          item.id === id
            ? { ...item, quantity: Math.max(1, quantity) }
            : item
        )
      );
    },

    removeItem(id) {
      setItems(current => current.filter(item => item.id !== id));
    },

    // Used by the full Cart Page to apply staged changes together.
    applyCartChanges(updatedItems) {
      setItems(updatedItems);
    },

    clearCart() {
      setItems([]);
    }
  }), [items]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
