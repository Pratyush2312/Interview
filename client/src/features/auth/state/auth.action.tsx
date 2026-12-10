import { createAsyncThunk } from "@reduxjs/toolkit";
import type { AuthUser, LoginUser, RegisterUser, User } from "../../../types/auth.type";
import { loginApi, registerApi } from "../api/auth.api";
// First generic for return type, second generic for argument type, third generic for error payload
export const handleRegisterThunk = createAsyncThunk<
  AuthUser,
  RegisterUser,
  { rejectValue: string }
>("auth/register", async (data: RegisterUser, thunkApi) => {
  try {
    const res = await registerApi(data);
    return res;
  } catch (error) {
    return thunkApi.rejectWithValue(
      error instanceof Error ? error.message : "Registration Failed",
    );
  }
});

export const handleLoginThunk = createAsyncThunk<
  AuthUser,
  LoginUser,
  { rejectValue: string }
>("auth/login", async (data: LoginUser, thunkApi) => {
  try {
    const res = await loginApi(data);
    return res;
  } catch (error) {
    return thunkApi.rejectWithValue(
      error instanceof Error ? error.message : "Login Failed",
    );
  }
});
