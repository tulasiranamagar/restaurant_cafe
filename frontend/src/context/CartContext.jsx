import { createContext, useEffect, useState } from "react";

export const CartContext = createContext(null);

const CART_STORAGE_KEY = "brew-bloom-cart";

const isValidMongoId = (id) => {
  return typeof id === "string" && /^[a-f\d]{24}$/i.test(id);
};

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem(CART_STORAGE_KEY)
      );

      if (!Array.isArray(savedCart)) return [];

      return savedCart
        .map((item) => {
          const mongoId = item._id || item.id;

          if (!isValidMongoId(mongoId)) return null;

          return {
            ...item,
            _id: mongoId,
            id: mongoId,
            quantity: Math.max(1, Number(item.quantity) || 1),
            price: Number(item.price) || 0,
          };
        })
        .filter(Boolean);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  const addToCart = (product) => {
    const productId = product._id || product.id;

    if (!isValidMongoId(productId)) {
      console.error("Invalid MongoDB product ID:", product);
      return;
    }

    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item._id === productId
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item._id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          _id: productId,
          id: productId,
          price: Number(product.price) || 0,
          quantity: 1,
        },
      ];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter(
        (item) => item._id !== productId
      )
    );
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item._id === productId
          ? { ...item, quantity: Number(quantity) }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem(CART_STORAGE_KEY);
  };

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
