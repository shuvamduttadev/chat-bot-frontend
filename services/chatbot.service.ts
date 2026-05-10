import { apiClient, type ApiResponse } from "@/lib/api"
import type {
  ChatbotResponse,
  ChatbotCreateRequest,
  ChatbotGeneralUpdate,
  ChatbotUISettingsUpdate,
  ChatbotBehaviorSettingsUpdate,
  ChatbotUIResponse,
} from "@/types/chatbot.types"

export async function getChatbots(): Promise<ApiResponse<ChatbotResponse[]>> {
  return apiClient<ChatbotResponse[]>("/v1/chatbots", {
    method: "GET",
  })
}

export async function createChatbot(
  params: ChatbotCreateRequest
): Promise<ApiResponse<ChatbotResponse>> {
  const form = new FormData()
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
  const form = new FormData()
  if (payload.name !== undefined) form.append("name", payload.name)
  if (payload.status !== undefined) form.append("status", payload.status)
  if (payload.model_name !== undefined) {
    form.append("model_name", payload.model_name ?? "")
  }
  if (payload.model_provider !== undefined) {
    form.append("model_provider", payload.model_provider ?? "")
  }

  return apiClient<ChatbotResponse>(`/v1/chatbots/${chatbotId}`, {
    method: "PUT",
    body: form,
  })
}

export async function deleteChatbot(
  chatbotId: string
): Promise<ApiResponse<ChatbotResponse>> {
  return apiClient<ChatbotResponse>(`/v1/chatbots/${chatbotId}`, {
    method: "DELETE",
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

export async function getChatbotAppearance(
  chatbotId: string
): Promise<ApiResponse<ChatbotUIResponse>> {
  return apiClient<ChatbotUIResponse>(`/v1/chatbot/appearance/${chatbotId}`, {
    method: "GET",
  })
}

export async function updateChatbotAppearance(
  chatbotId: string,
  payload: ChatbotUISettingsUpdate
): Promise<ApiResponse<ChatbotUIResponse>> {
  const form = new FormData()
  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      form.append(key, String(value))
    }
  })

  console.log("payload", payload)
  console.log("form", form)

  return apiClient<ChatbotUIResponse>(`/v1/chatbot/appearance/${chatbotId}`, {
    method: "PUT",
    body: form,
  })
}

