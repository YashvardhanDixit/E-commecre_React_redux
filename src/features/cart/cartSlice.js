/** @format */

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: {}, // normalized by productId: { id, quantity, product }
  totalQuantity: 0,
  totalPrice: 0,
};

const calculateTotals = (items) => {
  let totalQ = 0;
  let totalP = 0;
  Object.values(items).forEach((it) => {
    totalQ += it.quantity;
    totalP += it.quantity * (it.product.price || 0);
  });
  return { totalQ, totalP };
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const id = product.id;
      if (state.items[id]) {
        state.items[id].quantity += 1;
      } else {
        state.items[id] = { id, product, quantity: 1 };
      }
      const totals = calculateTotals(state.items);
      state.totalQuantity = totals.totalQ;
      state.totalPrice = totals.totalP;
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      delete state.items[id];
      const totals = calculateTotals(state.items);
      state.totalQuantity = totals.totalQ;
      state.totalPrice = totals.totalP;
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      if (state.items[id]) state.items[id].quantity = quantity;
      const totals = calculateTotals(state.items);
      state.totalQuantity = totals.totalQ;
      state.totalPrice = totals.totalP;
    },
    clearCart: (state) => {
      state.items = {};
      state.totalQuantity = 0;
      state.totalPrice = 0;
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
