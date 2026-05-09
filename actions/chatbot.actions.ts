"use server"

import { revalidatePath } from "next/cache"
import { createChatbot, getChatbots } from "@/services/chatbot.service"
import type { ChatbotResponse } from "@/types/chatbot.types"

export async function getChatbotsAction() {
  const response = await getChatbots()
  return response
}

export async function createChatbotAction(name: string) {
  if (!name.trim()) {
    return { success: false, error: { message: "Name is required" } }
  }

  const response = await createChatbot({ name })
  
  if (response.success) {
    revalidatePath("/app")
  }
  
  return response
}
