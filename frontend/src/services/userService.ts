/**
 * User profile service: fetching and updating the authenticated
 * user's own profile and password.
 */

import { apiClient } from "@/api/axiosClient";
import { ENDPOINTS } from "@/api/endpoints";
import type { ApiResponse } from "@/types/common";
import type { ChangePasswordPayload, UpdateProfilePayload, User } from "@/types/auth";

export const userService = {
  async getMe(): Promise<User> {
    const response = await apiClient.get<ApiResponse<User>>(ENDPOINTS.USERS.ME);
    return response.data.data;
  },

  async updateMe(payload: UpdateProfilePayload): Promise<User> {
    const response = await apiClient.put<ApiResponse<User>>(ENDPOINTS.USERS.ME, payload);
    return response.data.data;
  },

  async changePassword(payload: ChangePasswordPayload): Promise<void> {
    await apiClient.put<ApiResponse<null>>(ENDPOINTS.USERS.CHANGE_PASSWORD, payload);
  },
};
