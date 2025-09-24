/** @format */

import React from "react";
import { useGetProductsQuery } from "../features/products/productsApi";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const { data, error, isLoading } = useGetProductsQuery();

  if (isLoading) return <div>Loading products...</div>;
  if (error) return <div>Error loading products</div>;

  return (
    <div>
      <h2>Products</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 12,
        }}>
        {Array.isArray(data) &&
          data.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
