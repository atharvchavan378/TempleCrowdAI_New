/**
 * Thin wrapper around react-hot-toast providing consistent
 * success/error/loading toast helpers used across the app.
 */

import toastLib from "react-hot-toast";

export const toast = {
  success: (message: string) =>
    toastLib.success(message, {
      duration: 3500,
      style: {
        borderRadius: "12px",
        background: "var(--toast-bg, #1f2937)",
        color: "#fff",
      },
    }),
  error: (message: string) =>
    toastLib.error(message, {
      duration: 4500,
      style: {
        borderRadius: "12px",
        background: "var(--toast-bg, #1f2937)",
        color: "#fff",
      },
    }),
  loading: (message: string) => toastLib.loading(message),
  dismiss: (id?: string) => toastLib.dismiss(id),
};
