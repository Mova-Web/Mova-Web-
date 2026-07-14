import { createContext, useContext, useEffect, useState, useMemo } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'aldine_cart_v1';

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (book, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.bookId === book.id);
      const price = book.discountPrice || book.price;
      if (existing) {
        return prev.map((i) =>
          i.bookId === book.id ? { ...i, quantity: Math.min(i.quantity + quantity, book.stockQuantity) } : i
        );
      }
      return [
        ...prev,
        {
          bookId: book.id,
          title: book.title,
          author: book.author,
          image: book.image,
          price,
          stockQuantity: book.stockQuantity,
          quantity: Math.min(quantity, book.stockQuantity),
        },
      ];
    });
  };

  const removeItem = (bookId) => setItems((prev) => prev.filter((i) => i.bookId !== bookId));

  const updateQuantity = (bookId, quantity) =>
    setItems((prev) =>
      prev.map((i) => (i.bookId === bookId ? { ...i, quantity: Math.max(1, Math.min(quantity, i.stockQuantity)) } : i))
    );

  const clearCart = () => setItems([]);

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    return { subtotal: +subtotal.toFixed(2), count };
  }, [items]);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, ...totals }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
};
