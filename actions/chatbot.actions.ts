"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import type { ApiResponse } from "@/lib/api"
import { getSession } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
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

// Central helper to process chatbot API responses
function handleAuthRedirect<T>(response: ApiResponse<T>): ApiResponse<T> {
  return response
}

export async function getUserChatbotsAction() {
  const session = await getSession()
  if (!session) {
    return {
      success: false as const,
      error: { code: "UNAUTHORIZED", message: "Authentication required." },
    }
  }

  const chatbots = await prisma.chatbot.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: "desc" },
  })

  return { success: true as const, data: chatbots }
}

export async function getChatbotsAction() {
  const response = await getChatbots()
  return handleAuthRedirect(response)
}

export async function getChatbotAction(chatbotId: string) {
  const response = await getChatbot(chatbotId)
  return handleAuthRedirect(response)
}

export async function createChatbotAction(name: string) {
  if (!name.trim()) {
    return { success: false, error: { message: "Name is required" } }
  }
  const response = await createChatbot({ name })
  if (response.success) {
    revalidatePath("/app")
  }
  return handleAuthRedirect(response)
}

export async function updateChatbotAction(
  chatbotId: string,
  payload: ChatbotGeneralUpdate
) {
  const response = await updateChatbot(chatbotId, payload)
  if (response.success) {
    revalidatePath(`/app/${chatbotId}/settings`)
  }
  return handleAuthRedirect(response)
}

export async function updateChatbotUISettingsAction(
  chatbotId: string,
  payload: ChatbotUISettingsUpdate
) {
  const response = await updateChatbotUISettings(chatbotId, payload)
  if (response.success) {
    revalidatePath(`/app/${chatbotId}/settings/appearance`)
  }
  return handleAuthRedirect(response)
}

export async function updateChatbotBehaviorSettingsAction(
  chatbotId: string,
  payload: ChatbotBehaviorSettingsUpdate
) {
  const response = await updateChatbotBehaviorSettings(chatbotId, payload)
  if (response.success) {
    revalidatePath(`/app/${chatbotId}/settings/persona`)
  }
  return handleAuthRedirect(response)
}

export async function deleteChatbotAction(chatbotId: string) {
  const response = await deleteChatbot(chatbotId)
  if (response.success) {
    revalidatePath("/app")
  }
  return handleAuthRedirect(response)
}

export async function getChatbotAppearanceAction(chatbotId: string) {
  const response = await getChatbotAppearance(chatbotId)
  return handleAuthRedirect(response)
}

export async function updateChatbotAppearanceAction(
  chatbotId: string,
  payload: ChatbotUISettingsUpdate
) {
  const response = await updateChatbotAppearance(chatbotId, payload)
  if (response.success) {
    revalidatePath(`/app/${chatbotId}/appearance`)
  }
  return handleAuthRedirect(response)
}
