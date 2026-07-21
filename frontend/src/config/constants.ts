/**
 * Application-wide constants: storage keys, route paths, and display
 * label maps for enums used throughout the UI.
 */

export const STORAGE_KEYS = {
  ACCESS_TOKEN: "tca_access_token",
  REFRESH_TOKEN: "tca_refresh_token",
  THEME: "tca_theme",
} as const;

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  SIGNUP: "/signup",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  TEMPLES: "/temples",
  TEMPLE_DETAILS: "/temples/:id",
  TEMPLE_REGISTER: "/temples/register",
  TEMPLE_EDIT: "/temples/:id/edit",
  DASHBOARD: "/dashboard",
  ADMIN_USERS: "/dashboard/admin/users",
  ADMIN_TEMPLES: "/dashboard/admin/temples",
  ADMIN_APPROVALS: "/dashboard/admin/approvals",
  OWNER_TEMPLES: "/dashboard/owner/temples",
  OWNER_GALLERY: "/dashboard/owner/gallery",
  VISITOR_FAVORITES: "/dashboard/visitor/favorites",
  AI_CHATBOT: "/ai/chatbot",
  AI_CROWD: "/ai/crowd-prediction",
  AI_PARKING: "/ai/parking-prediction",
  AI_RECOMMENDATIONS: "/ai/recommendations",
  PROFILE: "/profile",
  SETTINGS: "/settings",
} as const;

export const TEMPLE_TYPE_LABELS = {
  shiva: "Shiva Temple",
  vishnu: "Vishnu Temple",
  devi: "Devi Temple",
  ganesha: "Ganesha Temple",
  hanuman: "Hanuman Temple",
  murugan: "Murugan Temple",
  ayyappa: "Ayyappa Temple",
  jain: "Jain Temple",
  buddhist: "Buddhist Temple",
  gurudwara: "Gurudwara",
  other: "Other",

  krishna: "Shri Krishna Temple",
  rama: "Shri Ram Temple",
  vitthal: "Vitthal Temple",
  dattatreya: "Dattatreya Temple",
  sai: "Sai Baba Temple",
  khandoba: "Khandoba Temple",
  mahalaxmi: "Mahalaxmi Temple",
  tuljabhavani: "Tulja Bhavani Temple",
  renuka: "Renuka Devi Temple",
  shani: "Shani Temple",
  surya: "Surya Temple",
  navagraha: "Navagraha Temple"
};

export const TEMPLE_STATUS_LABELS: Record<string, string> = {
  pending: "Pending Review",
  verified: "Verified",
  rejected: "Rejected",
};

export const USER_ROLE_LABELS: Record<string, string> = {
  admin: "Administrator",
  temple_owner: "Temple Owner",
  visitor: "Visitor",
};

export const INDIAN_STATES: string[] = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
];
