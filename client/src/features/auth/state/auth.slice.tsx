import { createSlice } from "@reduxjs/toolkit";
import { handleLoginThunk, handleRegisterThunk } from "./auth.action";
import type { User } from "../../../types/auth.type";
export interface UserSlice {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  error: string | null;
  isLoading: boolean;
}

const initialState: UserSlice = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  error: null,
  isLoading: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(handleRegisterThunk.rejected, (state, action) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.error = action.payload ?? null;
    });
    builder.addCase(handleRegisterThunk.pending, (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(handleRegisterThunk.fulfilled, (state, action) => {
      state.user = action.payload.user ?? null;
      state.accessToken = null;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.error = null;
    });
    builder.addCase(handleLoginThunk.rejected, (state, action) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.error = action.payload ?? null;
    });
    builder.addCase(handleLoginThunk.pending, (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(handleLoginThunk.fulfilled, (state, action) => {
      state.user = action.payload.user ?? null;
      state.accessToken = action.payload.accessToken ?? null;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.error = null;
    });
  },
});

export default authSlice.reducer;
