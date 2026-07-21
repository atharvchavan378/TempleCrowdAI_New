/**
 * Types for AI feature endpoints: crowd prediction, parking prediction,
 * recommendations, and chatbot.
 */

export interface CrowdPredictionPayload {
  temple_id: number;
  target_date: string;
}

export interface CrowdPredictionResult {
  temple_id: number;
  target_date: string;
  predicted_crowd_level: string;
  predicted_visitor_count: number;
  confidence: number;
}

export interface ParkingPredictionPayload {
  temple_id: number;
  target_date: string;
  target_hour: number;
}

export interface ParkingPredictionResult {
  temple_id: number;
  target_date: string;
  target_hour: number;
  predicted_availability_percent: number;
  recommendation: string;
}

export interface TempleRecommendationPayload {
  preferred_deity?: string;
  state?: string;
  max_distance_km?: number;
  latitude?: number;
  longitude?: number;
  limit?: number;
}

export interface RecommendedTemple {
  temple_id: number;
  temple_name: string;
  city: string;
  state: string;
  relevance_score: number;
}

export interface ChatbotPayload {
  message: string;
  temple_id?: number;
}

export interface ChatbotResult {
  reply: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
  timestamp: number;
}
