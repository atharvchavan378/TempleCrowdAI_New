/**
 * React Query hooks for AI APIs.
 */

import { useMutation, useQuery } from "@tanstack/react-query";
import { aiService } from "@/services/aiService";

// ---------- POST APIs ----------

export function useCrowdPrediction() {
  return useMutation({ mutationFn: aiService.predictCrowd });
}

export function useParkingPrediction() {
  return useMutation({
    mutationFn: aiService.predictParking,
  });
}

export function useTempleRecommendations() {
  return useMutation({ mutationFn: aiService.recommend });
}

export function useChatbot() {
  return useMutation({ mutationFn: aiService.chat });
}

// ---------- GET APIs ----------

export function useDailyForecast() {
  return useQuery({
    queryKey: ["dailyForecast"],
    queryFn: aiService.getDailyForecast,
  });
}

export function useLiveStatus() {
  return useQuery({
    queryKey: ["liveStatus"],
    queryFn: aiService.getLiveStatus,
  });
}

export function useAnalyticsDashboard() {
  return useQuery({
    queryKey: ["dashboardAI"],
    queryFn: () => aiService.getAnalyticsDashboard(),
  });
}

export function useAlerts() {
  return useQuery({
    queryKey: ["alerts"],
    queryFn: aiService.getAlerts,
  });
}

export function useHeatmap() {
  return useQuery({
    queryKey: ["heatmap"],
    queryFn: aiService.getHeatmap,
  });
}

export function useAdminAI() {
  return useQuery({
    queryKey: ["adminAI"],
    queryFn: aiService.getAdminAI,
  });
}

export function useRouteRecommendation() {
  return useQuery({
    queryKey: ["route"],
    queryFn: aiService.getRoute,
  });
}

export function useTempleAnalytics(
  templeId?: number
) {
  return useQuery({
    queryKey: ["templeAnalytics", templeId],
    queryFn: () => aiService.getTempleAnalytics(templeId!),
    enabled: !!templeId,
  });
}