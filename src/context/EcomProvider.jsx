import React, { createContext, useState } from "react";

export const ecomContext = createContext();

export default function EcomProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [data, setData] = useState([]);
  const [btnDisable, setBtnDisable] = useState([]);

  function addToCart(obj) {
    return setCart([...cart, { ...obj, quantity: 1 }]);
  }

  console.log(cart);
  function incHandel(product) {
    setCart(
      cart.map((cartProduct) => {
        return cartProduct.id === product.id
          ? { ...cartProduct, quantity: cartProduct.quantity + 1 }
          : cartProduct;
      })
    );
  }

  function removeFromCart(product) {
    setCart(cart.filter((item) => item.id !== product.id));
    setBtnDisable(btnDisable.filter((id) => id !== product.id));
  }

  function decHandel(product) {
    setCart(
      cart.map((cartProduct) => {
        return cartProduct.id === product.id
          ? { ...cartProduct, quantity: cartProduct.quantity - 1 }
          : cartProduct;
      })
    );

    console.log(product.quantity);
  }

  function disableBtn(id) {
    const findId = data.find((obj) => {
      return id === obj.id;
    });

    if (findId) {
      addToCart(findId);
      // setBtnDisable((xyz) => {
      //   return [...xyz, id];
      // });
      setBtnDisable([...btnDisable, id]);
    }
  }

  console.log(btnDisable);

  return (
    <div>
      <ecomContext.Provider
        value={{
          cart,
          btnDisable,
          setCart,
          addToCart,
          decHandel,
          incHandel,
          disableBtn,
          removeFromCart,
          data,
          setData,
        }}
      >
        {children}
      </ecomContext.Provider>
    </div>
  );
}
