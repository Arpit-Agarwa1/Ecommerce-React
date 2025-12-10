import React, { createContext, useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ecomContext } from "./context/EcomProvider";

export default function Products({ data }) {
  const {
    addToCart,
    disableBtn,
    btnDisable,
    incHandel,
    decHandel,
    setCart,
    removeFromCart,
    cart,
  } = useContext(ecomContext);

  return (
    <div>
      <div className="container">
        {data.map((obj) => {
          return (
            <div className="box" key={obj.id}>
              <div className="title">
                <h3>{obj.title}</h3>
              </div>
              <div className="image">
                <Link to={`/product/${obj.id}`}>
                  <img src={obj.image} alt="" />
                </Link>
              </div>
              <div className="price">{obj.price}</div>
              <div className="description">{obj.description}</div>
              {btnDisable.includes(obj.id) && (
                <div className="cart-btns">
                  <button onClick={() => incHandel(obj)}>+</button>
                  <div className="cart-qty">
                    {cart.find((item) => item.id === obj.id)?.quantity || 1}
                  </div>
                  <button onClick={() => decHandel(obj)}>-</button>
                  <button
                    className="delete-btn"
                    onClick={() => removeFromCart(obj)}
                  >
                    🗑️
                  </button>
                </div>
              )}
              {!btnDisable.includes(obj.id) && (
                <button
                  className={btnDisable.includes(obj.id) ? "hidden" : ""}
                  onClick={() => {
                    disableBtn(obj.id);
                  }}
                  // disabled={btnDisable.includes(obj.id)}
                >
                  Add to Cart
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
