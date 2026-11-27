import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'asva_cart_v1';
const CartContext = createContext(null);

const readStoredCart = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      item =>
        item &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.qty === 'number' &&
        item.qty > 0
    );
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or restricted environments
    }
  }, [items]);

  const addItem = (item, qty = 1) => {
    const safeQty = Math.min(10, Math.max(1, Number(qty) || 1));
    setItems(prev => {
      const existingIndex = prev.findIndex(entry => entry.id === item.id);
      if (existingIndex >= 0) {
        return prev.map((entry, idx) =>
          idx === existingIndex ? { ...entry, qty: Math.min(10, entry.qty + safeQty) } : entry
        );
      }
      return [...prev, { ...item, qty: safeQty }];
    });
  };

  const removeItem = id => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQty = (id, qty) => {
    const nextQty = Math.min(10, Math.max(1, Number(qty) || 1));
    setItems(prev => prev.map(item => (item.id === id ? { ...item, qty: nextQty } : item)));
  };

  const clearCart = () => {
    setItems([]);
  };

  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + (typeof item.price === 'number' ? item.price * item.qty : 0), 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQty,
        clearCart,
        count,
        subtotal,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false)
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

