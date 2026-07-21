/**
 * Thin wrapper around localStorage for storing JWT tokens and the
 * theme preference. Centralizing this makes it trivial to swap the
 * storage mechanism later (e.g. httpOnly cookies) without touching
 * every call site.
 */

import { STORAGE_KEYS } from "@/config/constants";

export const tokenStorage = {
  getAccessToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  },
  getRefreshToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
  },
  setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
  },
  clearTokens(): void {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
  },
};

export const themeStorage = {
  get(): "light" | "dark" | null {
    return localStorage.getItem(STORAGE_KEYS.THEME) as "light" | "dark" | null;
  },
  set(theme: "light" | "dark"): void {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  },
};
