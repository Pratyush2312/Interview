import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { handleLoginThunk, handleMeThunk, handleRegisterThunk } from "./auth.action";
import type { User } from "../../../types/auth.type";
export interface UserSlice {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  error: string | null;
  isLoading: boolean;
  isInitializing: boolean;
}

const initialState: UserSlice = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  error: null,
  isLoading: false,
  isInitializing: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
    },

    clearAuth: (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
    },
  },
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
    builder.addCase(handleMeThunk.pending, (state) => {
      state.isInitializing = true;
    });

    builder.addCase(handleMeThunk.fulfilled, (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.isInitializing = false;
    });

    builder.addCase(handleMeThunk.rejected, (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.isInitializing = false;
    });
  },
});

export const { setAccessToken, clearAuth } = authSlice.actions;
export default authSlice.reducer;
