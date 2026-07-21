/**
 * Shared types used across the entire application: the standard API
 * response envelope and pagination metadata returned by list endpoints.
 */

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PaginationMeta {
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export interface PaginatedData<T> {
  items: T[];
  meta: PaginationMeta;
}

export interface ApiErrorPayload {
  success: false;
  message: string;
  data?: { errors?: string[] } | null;
}
