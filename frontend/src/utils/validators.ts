/**
 * Shared validation helpers used by React Hook Form `rules` /
 * `validate` options across the application's forms.
 */

export const emailPattern = {
  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  message: "Enter a valid email address",
};

export const phonePattern = {
  value: /^\+?[0-9]{10,15}$/,
  message: "Enter a valid phone number (10-15 digits)",
};

export const pincodePattern = {
  value: /^[0-9]{4,10}$/,
  message: "Enter a valid pincode",
};

export function validateLatitude(value: number | string): string | true {
  const num = Number(value);
  if (Number.isNaN(num) || num < -90 || num > 90) {
    return "Latitude must be between -90 and 90";
  }
  return true;
}

export function validateLongitude(value: number | string): string | true {
  const num = Number(value);
  if (Number.isNaN(num) || num < -180 || num > 180) {
    return "Longitude must be between -180 and 180";
  }
  return true;
}

export function validatePasswordStrength(value: string): string | true {
  if (!/[A-Za-z]/.test(value) || !/[0-9]/.test(value)) {
    return "Password must contain at least one letter and one digit";
  }
  return true;
}
