/**
 * Dashboard service: aggregate summary statistics.
 */

import { apiClient } from "@/api/axiosClient";
import { ENDPOINTS } from "@/api/endpoints";
import type { ApiResponse } from "@/types/common";
import type { DashboardSummary } from "@/types/dashboard";

export const dashboardService = {
  async getSummary(): Promise<DashboardSummary> {
    const response = await apiClient.get<ApiResponse<DashboardSummary>>(
      ENDPOINTS.DASHBOARD.SUMMARY
    );
    return response.data.data;
  },
};
