import { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  function addItem(dish) {
    if (!dish.is_available) return;
    setItems((prev) => {
      if (prev.some((item) => item.id === dish.id)) return prev;
      return [...prev, { ...dish, quantity: 1 }];
    });
  }

  function removeItem(dishId) {
    setItems((prev) => prev.filter((item) => item.id !== dishId));
  }

  function clearCart() {
    setItems([]);
  }

  function isInCart(dishId) {
    return items.some((item) => item.id === dishId);
  }

  const itemCount = items.reduce((count, item) => count + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        clearCart,
        isInCart,
        itemCount,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside a CartProvider');
  }
  return ctx;
}
