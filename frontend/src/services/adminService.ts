/**
 * Admin service: temple approval/rejection and user management.
 */

import { apiClient } from "@/api/axiosClient";
import { ENDPOINTS } from "@/api/endpoints";
import type { ApiResponse, PaginatedData } from "@/types/common";
import type { Temple } from "@/types/temple";
import type { User, UserRole } from "@/types/auth";

export const adminService = {
  async approveTemple(templeId: number | string): Promise<Temple> {
    const response = await apiClient.put<ApiResponse<Temple>>(
      ENDPOINTS.ADMIN.APPROVE_TEMPLE(templeId)
    );
    return response.data.data;
  },

  async rejectTemple(templeId: number | string, reason: string): Promise<Temple> {
    const response = await apiClient.put<ApiResponse<Temple>>(
      ENDPOINTS.ADMIN.REJECT_TEMPLE(templeId),
      { reason }
    );
    return response.data.data;
  },

  async listUsers(page: number, pageSize: number): Promise<PaginatedData<User>> {
    const response = await apiClient.get<ApiResponse<PaginatedData<User>>>(
      ENDPOINTS.ADMIN.USERS,
      { params: { page, page_size: pageSize } }
    );
    return response.data.data;
  },

  async updateUserRole(userId: number | string, role: UserRole): Promise<User> {
    const response = await apiClient.put<ApiResponse<User>>(
      ENDPOINTS.ADMIN.UPDATE_ROLE(userId),
      { role }
    );
    return response.data.data;
  },

  async updateUserStatus(userId: number | string, isActive: boolean): Promise<User> {
    const response = await apiClient.put<ApiResponse<User>>(
      ENDPOINTS.ADMIN.UPDATE_STATUS(userId),
      { is_active: isActive }
    );
    return response.data.data;
  },

  async deleteUser(userId: number | string): Promise<void> {
    await apiClient.delete<ApiResponse<null>>(ENDPOINTS.ADMIN.DELETE_USER(userId));
  },
};
