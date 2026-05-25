import { apiClient, type ApiResponse } from "@/lib/api"
import type { ChatbotFileResponse } from "@/types/file.types"

export async function uploadChatbotFiles(
  formData: FormData
): Promise<ApiResponse<Record<string, unknown>>> {
  return apiClient<Record<string, unknown>>("/v1/chatbot/files/upload", {
    method: "POST",
    body: formData,
  })
}

export async function getChatbotFiles(
  chatbotId: string
): Promise<ApiResponse<ChatbotFileResponse[]>> {
  return apiClient<ChatbotFileResponse[]>(`/v1/chatbot/files/${chatbotId}`, {
    method: "GET",
  })
}

export async function deleteChatbotFile(
  chatbotId: string,
  fileId: string
): Promise<ApiResponse<ChatbotFileResponse>> {
  return apiClient<ChatbotFileResponse>(`/v1/chatbot/files/${chatbotId}/${fileId}`, {
    method: "DELETE",
  })
}
