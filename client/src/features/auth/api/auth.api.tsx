import { api } from "../../../config/axiosInstance";
import type { LoginUser, RegisterUser } from "../../../types/auth.type";

export const registerApi = async (data: RegisterUser) => {
  try {
    const res = await api.post("/auth/register", data);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const loginApi = async (data: LoginUser) => {
  try {
    const res = await api.post("/auth/login", data);
    return res.data.data;
  } catch (error) {
    console.log(error);
  }
};

export const refreshApi = async () => {
  try {
    const res = await api.post("/auth/me");
    return res.data.data;
  } catch (error) {
    console.log(error);
  }
};
