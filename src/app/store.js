/** @format */

import { configureStore } from "@reduxjs/toolkit";
import { productsApi } from "../features/products/productsApi";
import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/auth/authSlice";
import logger from "./rootMiddleware";

export const store = configureStore({
  reducer: {
    [productsApi.reducerPath]: productsApi.reducer, // RTK Query reducer
    cart: cartReducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware, logger),
  devTools: process.env.NODE_ENV !== "production",
});

export default store;
