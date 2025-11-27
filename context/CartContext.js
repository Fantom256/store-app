import { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // ---------------------------
  // ➕ Добавление товара
  // ---------------------------
  function addToCart(product) {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);

      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { product, quantity: 1 }];
      }
    });
  }

  // ---------------------------
  // ➖ Удаление одной штуки товара
  // ---------------------------
  function removeOne(productId) {
    setCartItems(prev => {
      return prev
        .map(item => {
          if (item.product.id === productId) {
            return { ...item, quantity: item.quantity - 1 };
          }
          return item;
        })
        .filter(item => item.quantity > 0);
    });
  }

  // ---------------------------
  // ❌ Полное удаление товара
  // ---------------------------
  function removeFromCart(productId) {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  }

  // ---------------------------
  // 🛒 Очистить корзину
  // ---------------------------
  function clearCart() {
    setCartItems([]);
  }

  // ---------------------------
  // 💰 Итоговая сумма
  // ---------------------------
  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  // ---------------------------
  // 💾 Сохранение в AsyncStorage
  // ---------------------------
  useEffect(() => {
    AsyncStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    AsyncStorage.getItem("cart").then(data => {
      if (data) setCartItems(JSON.parse(data));
    });
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeOne,
        removeFromCart,
        clearCart,
        total
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
