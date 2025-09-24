/** @format */

import { createSelector } from "@reduxjs/toolkit";

// Example selector combining RTK Query cache + local UI state
export const selectProductsResult = (state) => state.productsApi.queries;

// Memoized example placeholder (you can adapt to local filters/search)
export const selectFilteredProducts = createSelector(
  [(state) => state.productsApi.queries, (state, search) => search],
  (queries, search) => {
    // This is a simplified example. In real apps you might read the cached data more directly
    const products = [];
    // ...build list from queries
    return products.filter((p) =>
      p.title?.toLowerCase().includes(search?.toLowerCase() || "")
    );
  }
);
