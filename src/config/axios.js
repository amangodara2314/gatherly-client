import axios from "axios";
import Cookies from "js-cookie";
import { API_ENDPOINTS } from "../constants/apiEndpoints";
import apiBaseUrl from "../constants/env";
import { ROUTES } from "../constants/appConstants";

let isRefreshing = false;
let refreshPromise = null;

const api = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
});

export function setAccessToken(token) {
  if (token) {
    Cookies.set("accessToken", token, { expires: 7 });
  } else {
    Cookies.remove("accessToken");
  }
}

export function getAccessToken() {
  return Cookies.get("accessToken") || null;
}

export function clearAccessToken() {
  Cookies.remove("accessToken");
}

export function rotateTokensSingleFlight() {
  if (!isRefreshing) {
    isRefreshing = true;
    refreshPromise = api
      .post(API_ENDPOINTS.AUTH.ROTATE_TOKENS)
      .then((response) => {
        const payload = response.data;
        const data = payload?.data ?? payload;
        const newAccessToken = data?.accessToken;

        if (!newAccessToken) {
          throw new Error("Invalid token rotation response");
        }

        setAccessToken(newAccessToken);
        return response;
      })
      .finally(() => {
        isRefreshing = false;
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

api.interceptors.request.use(
  (request) => {
    if (request.skipAuth) {
      request.headers?.delete?.("Authorization");
      if (request.headers) {
        delete request.headers.Authorization;
        delete request.headers.authorization;
      }
      return request;
    }

    const accessToken = Cookies.get("accessToken");
    if (accessToken) {
      request.headers.Authorization = `Bearer ${accessToken}`;
    }
    return request;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => {
    if (response.data?.success === false) {
      const error = new Error(
        response.data.message || "An unexpected error occurred.",
      );
      error.status = response.status;
      error.details = response.data.details ?? null;
      error.data = response.data.data ?? null;
      return Promise.reject(error);
    }
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    const excludedEndpoints = [
      API_ENDPOINTS.AUTH.ROTATE_TOKENS,
      API_ENDPOINTS.AUTH.LOGIN,
      API_ENDPOINTS.AUTH.REGISTER,
    ];

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest.skipAuth &&
      !originalRequest._retry &&
      !excludedEndpoints.includes(originalRequest.url)
    ) {
      originalRequest._retry = true;

      try {
        const response = await rotateTokensSingleFlight();
        const payload = response.data;
        const data = payload?.data ?? payload;
        const newAccessToken = data?.accessToken;
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return await api(originalRequest);
      } catch (refreshError) {
        clearAccessToken();
        if (window.location.pathname !== ROUTES.LOGIN) {
          window.location.href = ROUTES.LOGIN;
        }
        return Promise.reject(refreshError);
      }
    }

    if (error.response) {
      const payload = error.response.data;
      error.message =
        (typeof payload === "string" ? payload : payload?.message) ||
        error.message;
      error.details = payload?.details ?? null;
      error.status = error.response.status;
    }

    return Promise.reject(error);
  },
);

export default api;
