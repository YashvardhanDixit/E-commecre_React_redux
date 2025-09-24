/** @format */

import React from "react";
import { useParams, Link } from "react-router-dom";
import { useGetProductByIdQuery } from "../features/products/productsApi";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

export default function ProductDetail() {
  const { id } = useParams();
  const { data: product, isLoading, error } = useGetProductByIdQuery(id);
  const dispatch = useDispatch();

  if (isLoading) return <div>Loading product...</div>;
  if (error) return <div>Error loading product</div>;
  if (!product) return <div>Product not found</div>;

  return (
    <div
      style={{
        maxWidth: 1000,
        margin: "0 auto",
        display: "flex",
        gap: 24,
        alignItems: "flex-start",
      }}>
      <div style={{ flex: 1 }}>
        <img
          src={product.image}
          alt={product.title}
          style={{ width: "100%", maxWidth: 420, objectFit: "contain" }}
        />
      </div>

      <div style={{ flex: 2 }}>
        <h2>{product.title}</h2>
        <p style={{ color: "#666" }}>{product.description}</p>
        <div style={{ fontWeight: "bold", marginTop: 12, fontSize: 20 }}>
          ${product.price}
        </div>
        <div style={{ marginTop: 16 }}>
          <button
            onClick={() => dispatch(addToCart(product))}
            style={{ padding: "10px 14px" }}>
            Add to cart
          </button>
          <Link to="/" style={{ marginLeft: 12 }}>
            Back to products
          </Link>
        </div>
      </div>
    </div>
  );
}
