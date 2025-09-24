/** @format */

import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Checkout() {
  const auth = useSelector((s) => s.auth);
  const cart = useSelector((s) => s.cart);

  if (!auth?.user) {
    return (
      <div>
        <h2>Checkout</h2>
        <div>
          Please <Link to="/">login</Link> to proceed to checkout.
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2>Checkout</h2>
      <div>Items: {cart.totalQuantity}</div>
      <div>Total: ${Number(cart.totalPrice ?? 0).toFixed(2)}</div>
      <button onClick={() => alert("Order placed (mock)")}>Place Order</button>
    </div>
  );
}
