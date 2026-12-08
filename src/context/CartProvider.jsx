import { useCallback, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { CartContext } from "./cart-context.js";

// Owns the cart. It is saved in localStorage, so a refresh does not empty it.
// same between renders, so memo(MenuItemCard) can skip cards that did not change.
function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage("campuseats-cart", []);

  // useCallback: the SAME function every render (setCart never changes)
  const addToCart = useCallback(
    (item) => {
      setCart((prevCart) => {
        const existing = prevCart.find((line) => line.item.id === item.id);

        if (existing) {
          return prevCart.map((line) =>
            line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line,
          );
        }

        return [...prevCart, { item, qty: 1 }];
      });
    },
    [setCart],
  );

  const changeQty = useCallback(
    (itemId, delta) => {
      setCart((prevCart) =>
        prevCart
          .map((line) =>
            line.item.id === itemId ? { ...line, qty: line.qty + delta } : line,
          )
          .filter((line) => line.qty > 0),
      );
    },
    [setCart],
  );

  const removeFromCart = useCallback(
    (itemId) => {
      setCart((prevCart) => prevCart.filter((line) => line.item.id !== itemId));
    },
    [setCart],
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);

  // useMemo: a new value object only when the cart changes.
  // count and total are worked out from the cart, not stored.
  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0);
    const total = cart.reduce(
      (sum, line) => sum + line.item.price * line.qty,
      0,
    );
    return {
      cart,
      count,
      total,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
    };
  }, [cart, addToCart, changeQty, removeFromCart, clearCart]);

  return <CartContext value={value}>{children}</CartContext>;
}

export default CartProvider;
