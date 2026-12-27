import apiClient from "../config/client";

export async function getHealth() {
  const { data } = await apiClient.get("/health", { timeout: 60000 });
  return data;
}

export async function requestRagAnswer(payload) {
  const { data } = await apiClient.post("/api/rag/", payload);
  return data;
}

export async function requestFundingAnalysis(payload) {
  const { data } = await apiClient.post("/api/funding_analysis/", payload);
  return data;
}

export async function requestSuccessPrediction(payload) {
  const { data } = await apiClient.post("/api/success_prediction/", payload);
  return data;
}
