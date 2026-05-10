import { apiClient, type ApiResponse } from "@/lib/api"
import type {
  ChatbotResponse,
  ChatbotCreateRequest,
  ChatbotGeneralUpdate,
  ChatbotUISettingsUpdate,
  ChatbotBehaviorSettingsUpdate,
} from "@/types/chatbot.types"

export async function getChatbots(): Promise<ApiResponse<ChatbotResponse[]>> {
  return apiClient<ChatbotResponse[]>("/v1/chatbots", {
    method: "GET",
  })
}

export async function createChatbot(
  params: ChatbotCreateRequest
): Promise<ApiResponse<ChatbotResponse>> {
  const form = new URLSearchParams()
  form.append("name", params.name)

  return apiClient<ChatbotResponse>("/v1/chatbots", {
    method: "POST",
    body: form,
  })
}

export async function getChatbot(
  chatbotId: string
): Promise<ApiResponse<ChatbotResponse>> {
  return apiClient<ChatbotResponse>(`/v1/chatbots/${chatbotId}`, {
    method: "GET",
  })
}

export async function updateChatbot(
  chatbotId: string,
  payload: ChatbotGeneralUpdate
): Promise<ApiResponse<ChatbotResponse>> {
  return apiClient<ChatbotResponse>(`/v1/chatbots/${chatbotId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
}

export async function updateChatbotUISettings(
  chatbotId: string,
  payload: ChatbotUISettingsUpdate
): Promise<ApiResponse<ChatbotResponse>> {
  return apiClient<ChatbotResponse>(`/v1/chatbots/${chatbotId}/ui-settings`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
}

export async function updateChatbotBehaviorSettings(
  chatbotId: string,
  payload: ChatbotBehaviorSettingsUpdate
): Promise<ApiResponse<ChatbotResponse>> {
  return apiClient<ChatbotResponse>(`/v1/chatbots/${chatbotId}/behavior-settings`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
}
