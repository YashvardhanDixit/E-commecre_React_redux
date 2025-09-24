/** @format */

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  updateQuantity,
  clearCart,
} from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

export default function Cart() {
  const cart = useSelector((s) => s.cart);
  const items = Object.values(cart.items || {});
  const dispatch = useDispatch();

  return (
    <aside
      style={{ border: "1px solid #eee", padding: 12, background: "#fff" }}>
      <h2>Cart</h2>
      <div>Items: {cart.totalQuantity ?? 0}</div>
      <div>Total: ${Number(cart.totalPrice ?? 0).toFixed(2)}</div>

      <div style={{ marginTop: 8 }}>
        <button onClick={() => dispatch(clearCart())}>Clear</button>
        <Link to="/checkout" style={{ marginLeft: 8 }}>
          Go to Checkout
        </Link>
      </div>

      <ul style={{ listStyle: "none", padding: 0, marginTop: 12 }}>
        {items.length === 0 && <li style={{ color: "#777" }}>Cart is empty</li>}

        {items.map((it) => (
          <li
            key={it.id}
            style={{
              marginTop: 12,
              borderTop: "1px solid #f0f0f0",
              paddingTop: 12,
            }}>
            <div style={{ fontWeight: 600 }}>{it.product.title}</div>
            <div>${it.product.price}</div>

            <div style={{ marginTop: 6 }}>
              Qty:
              <input
                type="number"
                min={1}
                value={it.quantity}
                onChange={(e) =>
                  dispatch(
                    updateQuantity({
                      id: it.id,
                      quantity: Number(e.target.value),
                    })
                  )
                }
                style={{ width: 60, marginLeft: 8 }}
              />
              <button
                onClick={() => dispatch(removeFromCart(it.id))}
                style={{ marginLeft: 8 }}>
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
