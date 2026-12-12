import axios from "axios";
import type store from "../app/store";
import { clearAuth, setAccessToken } from "../features/auth/state/auth.slice";
import { api } from "./axiosInstance";
// passing the store to the function avoids circular dependency
export const setupInterceptors = (reduxStore: typeof store) => {
  api.interceptors.request.use((config) => {
    const { accessToken } = reduxStore.getState().auth;

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  });

  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;

      if (
        error.response?.status === 401 &&
        originalRequest &&
        !originalRequest._retry &&
        !originalRequest.url?.includes("/auth/login") &&
        !originalRequest.url?.includes("/auth/register") &&
        !originalRequest.url?.includes("/auth/refresh")
      ) {
        originalRequest._retry = true;

        try {
          const { data } = await axios.post(
            `${api.defaults.baseURL}/auth/refresh`,
            {},
            { withCredentials: true },
          );

          const accessToken = data.data.accessToken;

          reduxStore.dispatch(setAccessToken(accessToken));

          return api(originalRequest);
        } catch (err) {
          reduxStore.dispatch(clearAuth());
          return Promise.reject(err);
        }
      }

      return Promise.reject(error);
    },
  );
};
