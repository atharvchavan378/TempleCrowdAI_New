/**
 * Temple related types, mirroring the backend's Pydantic schemas for
 * temple creation, update, and API responses.
 */

export type TempleType =
  | "shiva"
  | "vishnu"
  | "devi"
  | "ganesha"
  | "hanuman"
  | "murugan"
  | "ayyappa"
  | "jain"
  | "buddhist"
  | "gurudwara"
  | "krishna"
  | "rama"
  | "vitthal"
  | "dattatreya"
  | "sai"
  | "khandoba"
  | "mahalaxmi"
  | "tuljabhavani"
  | "renuka"
  | "shani"
  | "surya"
  | "navagraha"
  | "other";

export type TempleStatus = "pending" | "verified" | "rejected";

export interface TempleImage {
  id: number;
  image_url: string;
}

export interface Temple {
  id: number;

  // ==========================
  // Basic Information
  // ==========================
  temple_name: string;
  local_name?: string | null;
  short_name?: string | null;

  temple_type: TempleType;
  temple_category?: string | null;

  description?: string | null;
  temple_story?: string | null;

  established_year?: number | null;
  founder?: string | null;
  main_deity?: string | null;
  sub_deity?: string | null;

  ownership?: string | null;

  // ==========================
  // Deity Information
  // ==========================
  goddess?: string | null;
  kuldaivat?: string | null;
  sampradaya?: string | null;

  // ==========================
  // Location
  // ==========================
  country: string;
  state: string;
  district: string;
  city: string;
  taluka?: string | null;
  village?: string | null;
  area?: string | null;
  landmark?: string | null;

  pincode: string;
  address: string;

  latitude: number;
  longitude: number;

  // ==========================
  // Contact
  // ==========================
  mobile: string;
  whatsapp?: string | null;
  alternate_mobile?: string | null;

  email?: string | null;

  website?: string | null;
  facebook?: string | null;
  instagram?: string | null;
  youtube?: string | null;
  twitter?: string | null;

  // ==========================
  // Images
  // ==========================
  temple_image?: string | null;
  gallery_images: TempleImage[];

  // ==========================
  // Timings
  // ==========================
  opening_time?: string | null;
  closing_time?: string | null;

  morning_aarti?: string | null;
  evening_aarti?: string | null;
  afternoon_aarti?: string | null;
  night_aarti?: string | null;

  // ==========================
  // Facilities
  // ==========================
  parking: boolean;
  washroom: boolean;
  wheelchair: boolean;
  medical_room: boolean;
  atm: boolean;
  drinking_water: boolean;
  cloak_room: boolean;
  prasad_counter: boolean;

  // ==========================
  // Trust
  // ==========================
  trust_name?: string | null;
  trust_registration_number?: string | null;

  // ==========================
  // Emergency
  // ==========================
  emergency_contact?: string | null;
  nearest_hospital?: string | null;
  police_station?: string | null;

  // ==========================
  // System Fields
  // ==========================
  status: TempleStatus;
  rejection_reason?: string | null;
  owner_id: number;

  created_at: string;
  updated_at: string;
}

export interface TempleListItem {
  id: number;
  temple_name: string;
  temple_type: TempleType;
  city: string;
  state: string;
  temple_image?: string | null;
  status: TempleStatus;
  latitude: number;
  longitude: number;
}

export type TempleFormValues = Omit<
  Temple,
  | "id"
  | "temple_image"
  | "gallery_images"
  | "status"
  | "rejection_reason"
  | "owner_id"
  | "created_at"
  | "updated_at"
>;

export interface TempleSearchParams {
  keyword?: string;
  temple_type?: TempleType;
  state?: string;
  city?: string;
  status?: TempleStatus;
  parking?: boolean;
  wheelchair?: boolean;
  page?: number;
  page_size?: number;
}

export interface TempleRejectPayload {
  reason: string;
}