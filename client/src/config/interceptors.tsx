import { useAppSelector } from "../app/hooks";
import store from "../app/store";
import { clearAuth, setAccessToken } from "../features/auth/state/auth.slice";
import { api } from "./axiosInstance";
api.interceptors.request.use((config) => {
  const { accessToken } = useAppSelector((state) => state.auth);
  if (accessToken) {
    config.headers.authorization = `Bearer ${accessToken}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
      const originalRequest = error.config;
      console.log(originalRequest);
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
        const { data } = await api.post(
          "auth/refresh",
          {},
          { withCredentials: true },
        );

        const accessToken = data.data.accessToken;

        store.dispatch(setAccessToken(accessToken));

        return api(originalRequest);
      } catch (err) {
        store.dispatch(clearAuth());
        return Promise.reject(err);
      }
    }
    return Promise.reject(error);
  },
);
