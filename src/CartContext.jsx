
import  { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addtocart=(product)=>{
   setCartItems((prev)=>{
    const exists=prev.find((item)=>item.id===product.id);
    if(exists){
      return prev.map((item)=>
      item.id===product.id
      ?{...item,quantity:item.quantity+1}:
      item
      )
    }
    return [...prev,{...product,quantity:1}];
   }) 
  }
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };


  const updatedquantity = (productId, quantity) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: Number(quantity) } : item
      )
    );
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addtocart, removeFromCart, updatedquantity}}
    >
      {children}
    </CartContext.Provider>
  );
};
