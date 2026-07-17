import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "https://suggestion-portal-ntpc.onrender.com";

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // send refresh-token cookie
});

let accessToken = null;
let refreshingPromise = null;

export const setAccessToken = (token) => {
  accessToken = token;
};

export const getAccessToken = () => accessToken;

api.interceptors.request.use((config) => {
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
      error.response?.data?.code === "TOKEN_EXPIRED" &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
      try {
        if (!refreshingPromise) {
          refreshingPromise = api.post("/auth/refresh").finally(() => {
            refreshingPromise = null;
          });
        }
        const { data } = await refreshingPromise;
        setAccessToken(data.accessToken);
        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        setAccessToken(null);
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
