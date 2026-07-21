import { apiClient } from "@/api/axiosClient";
import { ENDPOINTS } from "@/api/endpoints";
import type { ApiResponse } from "@/types/common";
import type {
  ChatbotPayload,
  CrowdPredictionPayload,
  CrowdPredictionResult,
  ParkingPredictionPayload,
  ParkingPredictionResult,
  RecommendedTemple,
  TempleRecommendationPayload,
} from "@/types/ai";

export const aiService = {
  async predictCrowd(payload: CrowdPredictionPayload): Promise<CrowdPredictionResult> {
    const response = await apiClient.post<ApiResponse<CrowdPredictionResult>>(
      ENDPOINTS.AI.CROWD_PREDICTION,
      payload
    );
    return response.data.data;
  },

  async predictParking(payload: ParkingPredictionPayload): Promise<ParkingPredictionResult> {
    const response = await apiClient.post<ApiResponse<ParkingPredictionResult>>(
      ENDPOINTS.AI.PARKING_PREDICTION,
      payload
    );
    return response.data.data;
  },

  async recommend(
    payload: TempleRecommendationPayload
  ): Promise<{ recommendations: RecommendedTemple[] }> {
    const response = await apiClient.post<
      ApiResponse<{ recommendations: RecommendedTemple[] }>
    >(ENDPOINTS.AI.RECOMMEND, payload);

    return response.data.data;
  },

  async chat(payload: ChatbotPayload) {
    const response = await apiClient.post(
      ENDPOINTS.AI.CHATBOT,
      payload
    );
    return response.data;
  },

  async getDailyForecast() {
    const res = await apiClient.get("/daily-forecast/");
    return res.data;
  },

  async getLiveStatus() {
    const res = await apiClient.get("/live-status/");
    return res.data;
  },

  async getAnalyticsDashboard() {
    const res = await apiClient.get("/dashboard-ai/");
    return res.data;
  },

  async getAlerts() {
    const res = await apiClient.get("/alerts/");
    return res.data;
  },

  async getHeatmap() {
    const res = await apiClient.get("/heatmap/");
    return res.data;
  },

  async getAdminAI() {
    const res = await apiClient.get("/admin-ai/");
    return res.data;
  },

  async getRoute() {
    const res = await apiClient.get("/route/");
    return res.data;
  },

  async getTempleAnalytics(templeId: number) {
    const res = await apiClient.get(`/analytics-dashboard/${templeId}`);
    return res.data;
  },
};