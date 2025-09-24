/** @format */

import React from "react";
import ProductList from "../components/ProductList";
import Cart from "../components/Cart";

export default function Home() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
      <ProductList />
      <Cart />
    </div>
  );
}
