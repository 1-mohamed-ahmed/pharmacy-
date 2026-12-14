import { useState, useEffect } from "react";
import { CartContext } from "./cartContext";

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cartItems");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [cartError, setCartError] = useState("");

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  // Add product to cart
  const addToCart = (product) => {
    setCartError("");

    const stock = Number(product.stock ?? 0);

    if (!Number.isInteger(stock) || stock <= 0) {
      setCartError("This product is currently out of stock.");
      return;
    }

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      const currentQuantity = existing ? existing.quantity : 0;

      if (currentQuantity >= stock) {
        setCartError("You cannot add more than the available stock.");
        return prev;
      }

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Remove product from cart
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    setCartError("");
  };

  // Update product quantity
  const updateQuantity = (id, quantity) => {
    setCartError("");

    if (!Number.isInteger(quantity) || quantity < 1) return;

    setCartItems((prev) => {
      const product = prev.find((item) => item.id === id);

      if (!product) return prev;

      const stock = Number(product.stock ?? 0);

      if (quantity > stock) {
        setCartError("Requested quantity exceeds available stock.");
        return prev;
      }

      return prev.map((item) =>
        item.id === id ? { ...item, quantity } : item,
      );
    });
  };

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        totalPrice,
        cartError,
        setCartError,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
