/**
 * Temple service: CRUD, listing, and search/filter API calls.
 */

import { apiClient } from "@/api/axiosClient";
import { ENDPOINTS } from "@/api/endpoints";
import type { ApiResponse, PaginatedData } from "@/types/common";
import type { Temple, TempleFormValues, TempleListItem, TempleSearchParams } from "@/types/temple";

export const templeService = {
  async createTemple(payload: TempleFormValues): Promise<Temple> {
    const response = await apiClient.post<ApiResponse<Temple>>(ENDPOINTS.TEMPLES.BASE, payload);
    return response.data.data;
  },

  async getTemple(id: number | string): Promise<Temple> {
    const response = await apiClient.get<ApiResponse<Temple>>(ENDPOINTS.TEMPLES.DETAIL(id));
    return response.data.data;
  },

  async updateTemple(id: number | string, payload: Partial<TempleFormValues>): Promise<Temple> {
    const response = await apiClient.put<ApiResponse<Temple>>(
      ENDPOINTS.TEMPLES.DETAIL(id),
      payload
    );
    return response.data.data;
  },

  async deleteTemple(id: number | string): Promise<void> {
    await apiClient.delete<ApiResponse<null>>(ENDPOINTS.TEMPLES.DETAIL(id));
  },

  async listTemples(
    page: number,
    pageSize: number,
    status?: string
  ): Promise<PaginatedData<TempleListItem>> {
    const response = await apiClient.get<ApiResponse<PaginatedData<TempleListItem>>>(
      ENDPOINTS.TEMPLES.BASE,
      { params: { page, page_size: pageSize, status } }
    );
    return response.data.data;
  },

  async searchTemples(params: TempleSearchParams): Promise<PaginatedData<TempleListItem>> {
    const response = await apiClient.get<ApiResponse<PaginatedData<TempleListItem>>>(
      ENDPOINTS.TEMPLES.SEARCH,
      { params }
    );
    return response.data.data;
  },
};
