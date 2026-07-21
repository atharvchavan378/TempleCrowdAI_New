/**
 * Authentication service: signup, login, and token refresh calls.
 */

import { apiClient } from "@/api/axiosClient";
import { ENDPOINTS } from "@/api/endpoints";
import type { ApiResponse } from "@/types/common";
import type {
  ForgotPasswordPayload,
  LoginPayload,
  ResetPasswordPayload,
  SignupPayload,
  TokenResponse,
  User,
} from "@/types/auth";

export const authService = {
  async signup(payload: SignupPayload): Promise<User> {
    const response = await apiClient.post<ApiResponse<User>>(ENDPOINTS.AUTH.SIGNUP, payload);
    return response.data.data;
  },

  async login(payload: LoginPayload): Promise<TokenResponse> {
    const response = await apiClient.post<ApiResponse<TokenResponse>>(
      ENDPOINTS.AUTH.LOGIN,
      payload
    );
    return response.data.data;
  },

  async refresh(refreshToken: string): Promise<TokenResponse> {
    const response = await apiClient.post<ApiResponse<TokenResponse>>(ENDPOINTS.AUTH.REFRESH, {
      refresh_token: refreshToken,
    });
    return response.data.data;
  },

  async forgotPassword(payload: ForgotPasswordPayload): Promise<{ reset_token: string }> {
    const response = await apiClient.post<ApiResponse<{ reset_token: string }>>(
      ENDPOINTS.AUTH.FORGOT_PASSWORD,
      payload
    );
    return response.data.data;
  },

  async resetPassword(payload: ResetPasswordPayload): Promise<void> {
    await apiClient.post<ApiResponse<null>>(ENDPOINTS.AUTH.RESET_PASSWORD, {
      token: payload.token,
      new_password: payload.new_password,
    });
  },
};
