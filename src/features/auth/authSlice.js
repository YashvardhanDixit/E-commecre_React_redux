/** @format */

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Mock login, normally you call an auth API
export const mockLogin = createAsyncThunk(
  "auth/mockLogin",
  async ({ username }) => {
    // simulate network
    await new Promise((r) => setTimeout(r, 400));
    return { username, token: "fake-jwt-token" };
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, token: null, loading: false },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(mockLogin.pending, (state) => {
        state.loading = true;
      })
      .addCase(mockLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.username;
        state.token = action.payload.token;
      })
      .addCase(mockLogin.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
