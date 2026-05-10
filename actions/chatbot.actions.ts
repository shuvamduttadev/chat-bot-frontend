"use server"

import { revalidatePath } from "next/cache"
import {
  createChatbot,
  getChatbots,
  getChatbot,
  updateChatbot,
  updateChatbotUISettings,
  updateChatbotBehaviorSettings,
  deleteChatbot,
  getChatbotAppearance,
  updateChatbotAppearance,
} from "@/services/chatbot.service"
import type {
  ChatbotGeneralUpdate,
  ChatbotUISettingsUpdate,
  ChatbotBehaviorSettingsUpdate,
} from "@/types/chatbot.types"

export async function getChatbotsAction() {
  const response = await getChatbots()
  return response
}

export async function getChatbotAction(chatbotId: string) {
  const response = await getChatbot(chatbotId)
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

export async function updateChatbotAction(
  chatbotId: string,
  payload: ChatbotGeneralUpdate
) {
  const response = await updateChatbot(chatbotId, payload)
  if (response.success) {
    revalidatePath(`/app/${chatbotId}/settings`)
  }
  return response
}

export async function updateChatbotUISettingsAction(
  chatbotId: string,
  payload: ChatbotUISettingsUpdate
) {
  const response = await updateChatbotUISettings(chatbotId, payload)
  if (response.success) {
    revalidatePath(`/app/${chatbotId}/settings/appearance`)
  }
  return response
}

export async function updateChatbotBehaviorSettingsAction(
  chatbotId: string,
  payload: ChatbotBehaviorSettingsUpdate
) {
  const response = await updateChatbotBehaviorSettings(chatbotId, payload)
  if (response.success) {
    revalidatePath(`/app/${chatbotId}/settings/persona`)
  }
  return response
}

export async function deleteChatbotAction(chatbotId: string) {
  const response = await deleteChatbot(chatbotId)
  if (response.success) {
    revalidatePath("/app")
  }
  return response
}

export async function getChatbotAppearanceAction(chatbotId: string) {
  const response = await getChatbotAppearance(chatbotId)
  return response
}

export async function updateChatbotAppearanceAction(
  chatbotId: string,
  payload: ChatbotUISettingsUpdate
) {
  const response = await updateChatbotAppearance(chatbotId, payload)
  if (response.success) {
    revalidatePath(`/app/${chatbotId}/appearance`)
  }
  return response
}
