import { createContext, useEffect, useState } from "react";

export const CartProductContext = createContext();

const CartProductProvider = ({ children }) => {
  const [cartProducts, setCartProducts] = useState(() => {
    return localStorage.getItem("products") ? JSON.parse(localStorage.getItem("products")) : [];
  });

  // إضافة منتج: إذا كان موجوداً نزيد الكمية، وإذا لم يكن موجوداً نضيفه بـ quantity = 1
  const addToCart = (item) => {
    setCartProducts((prev) => {
      const isExist = prev.find((p) => p.id === item.id);
      if (isExist) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, quantity: (p.quantity || 1) + 1 } : p
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  // حذف منتج
  const removeFromCart = (id) => {
    setCartProducts((prev) => prev.filter((product) => product.id !== id));
  };

  // تحديث الكمية (الزيادة والنقصان)
  const updateQuantity = (id, type) => {
    setCartProducts((prev) =>
      prev.map((product) => {
        if (product.id === id) {
          const newQty = type === "plus" ? (product.quantity || 1) + 1 : (product.quantity || 1) - 1;
          return { ...product, quantity: Math.max(1, newQty) }; // لا يسمح بأقل من 1
        }
        return product;
      })
    );
  };

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(cartProducts));
  }, [cartProducts]);

  return (
    <CartProductContext.Provider value={{ cartProducts, addToCart, removeFromCart, updateQuantity }}>
      {children}
    </CartProductContext.Provider>
  );
};

export default CartProductProvider;