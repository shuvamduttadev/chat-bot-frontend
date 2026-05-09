import { apiClient, type ApiResponse } from "@/lib/api"
import type { ChatbotResponse, ChatbotCreateRequest } from "@/types/chatbot.types"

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
