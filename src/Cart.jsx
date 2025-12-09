import React, { useContext } from "react";
import { ecomContext } from "./context/EcomProvider";

import "./Cart.css";

export default function Cart() {
  const { cart, incHandel, decHandel, removeFromCart } =
    useContext(ecomContext);

  if (cart.length === 0) {
    return <div className="empty-cart">🛒 Your Cart is Empty</div>;
  }

  return (
    <div className="cart-page">
      {cart.map((product) => (
        <div className="cart-item" key={product.id}>
          <div className="cart-image">
            <img src={product.image} alt={product.title} />
          </div>

          <div className="cart-title">{product.title}</div>

          <div className="cart-price">${product.price}</div>

          <div className="cart-btns">
            <button onClick={() => incHandel(product)}>+</button>
            <div className="cart-qty">{product.quantity}</div>
            <button onClick={() => decHandel(product)}>-</button>
            <button
              className="delete-btn"
              onClick={() => removeFromCart(product)}
            >
              🗑️
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
