export interface ChatbotResponse {
  id: string
  name: string
  created_at: string
  updated_at: string
}

export interface ChatbotCreateRequest {
  name: string
}
