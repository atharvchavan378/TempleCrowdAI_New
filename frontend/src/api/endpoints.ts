/**
 * Centralized map of every backend API endpoint path. Service modules
 * import from here instead of hardcoding URL strings.
 */

export const ENDPOINTS = {
  AUTH: {
    SIGNUP: "/auth/signup",
    LOGIN: "/auth/login",
    REFRESH: "/auth/refresh",
    FORGOT_PASSWORD: "/auth/forgot-password",
    RESET_PASSWORD: "/auth/reset-password",
  },
  USERS: {
    ME: "/users/me",
    CHANGE_PASSWORD: "/users/me/change-password",
  },
  TEMPLES: {
    BASE: "/temples",
    SEARCH: "/temples/search",
    DETAIL: (id: number | string) => `/temples/${id}`,
  },
  UPLOADS: {
    TEMPLE_IMAGE: (templeId: number | string) => `/uploads/temples/${templeId}/image`,
    TEMPLE_GALLERY: (templeId: number | string) => `/uploads/temples/${templeId}/gallery`,
  },
  DASHBOARD: {
    SUMMARY: "/dashboard/summary",
  },
  ADMIN: {
    APPROVE_TEMPLE: (templeId: number | string) => `/admin/temples/${templeId}/approve`,
    REJECT_TEMPLE: (templeId: number | string) => `/admin/temples/${templeId}/reject`,
    USERS: "/admin/users",
    UPDATE_ROLE: (userId: number | string) => `/admin/users/${userId}/role`,
    UPDATE_STATUS: (userId: number | string) => `/admin/users/${userId}/status`,
    DELETE_USER: (userId: number | string) => `/admin/users/${userId}`,
  },
  AI: {
    CROWD_PREDICTION: "/ai/crowd-prediction",
    PARKING_PREDICTION: "/ai/parking-prediction",
    RECOMMEND: "/ai/recommend",

    CHATBOT: "/chatbot/",

    DAILY_FORECAST: "/daily-forecast/",
    LIVE_STATUS: "/live-status/",
    ANALYTICS_DASHBOARD: "/analytics-dashboard/",
    ALERTS: "/alerts/",
    HEATMAP: "/heatmap/",
    ADMIN_AI: "/admin-ai/",
    ROUTE: "/route/",
    TEMPLE_ANALYTICS: (templeId: number | string) =>
      `/analytics-dashboard/${templeId}`,
  },
} as const;