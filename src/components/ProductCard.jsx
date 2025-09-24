/** @format */

import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  if (!product) return null;

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: 12,
        borderRadius: 6,
        background: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
      }}>
      <Link
        to={`/product/${product.id}`}
        style={{ color: "inherit", textDecoration: "none" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: 140,
          }}>
          <img
            src={product.image}
            alt={product.title}
            style={{ maxHeight: 120, objectFit: "contain" }}
          />
        </div>
        <h3 style={{ fontSize: 14, margin: "8px 0" }}>{product.title}</h3>
      </Link>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 8,
        }}>
        <strong>${product.price}</strong>
        <button
          onClick={() => dispatch(addToCart(product))}
          style={{ padding: "6px 10px" }}>
          Add
        </button>
      </div>
    </div>
  );
}
