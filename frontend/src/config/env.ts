/**
 * Centralized access to Vite environment variables. Import this module
 * instead of referencing `import.meta.env` directly elsewhere.
 */

export const env = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1",
  UPLOADS_BASE_URL: import.meta.env.VITE_UPLOADS_BASE_URL || "http://localhost:8000",
} as const;
