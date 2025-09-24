/** @format */

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { mockLogin, logout } from "../features/auth/authSlice";

export default function Header() {
  const auth = useSelector((s) => s.auth);
  const cartQty = useSelector((s) => s.cart.totalQuantity);
  const dispatch = useDispatch();

  return (
    <header
      style={{
        padding: 12,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #eee",
      }}>
      <h1>My Store</h1>
      <div>
        <span style={{ marginRight: 12 }}>Cart: {cartQty}</span>
        {auth.user ? (
          <>
            <span style={{ marginRight: 8 }}>Hi, {auth.user}</span>
            <button onClick={() => dispatch(logout())}>Logout</button>
          </>
        ) : (
          <button onClick={() => dispatch(mockLogin({ username: "demo" }))}>
            Login
          </button>
        )}
      </div>
    </header>
  );
}
