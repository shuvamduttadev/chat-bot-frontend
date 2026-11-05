"use server"

import { revalidatePath } from "next/cache"
import type { ApiResponse } from "@/lib/api"
import { getSession } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import {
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
import type { UserChatbot, UserChatbotUpdate } from "@/types/chatbot.types"

// Central helper to process chatbot API responses
function handleAuthRedirect<T>(response: ApiResponse<T>): ApiResponse<T> {
  return response
}

function unauthorized<T>(): ApiResponse<T> {
  return {
    success: false,
    error: { code: "UNAUTHORIZED", message: "Authentication required." },
  }
}

function isValidChatbotId(id: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)
}

export async function getUserChatbotsAction(): Promise<ApiResponse<UserChatbot[]>> {
  const session = await getSession()
  if (!session) return unauthorized()

  const chatbots = await prisma.chatbot.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: "desc" },
  })

  return { success: true, data: chatbots }
}

export async function getUserChatbotAction(chatbotId: string): Promise<ApiResponse<UserChatbot>> {
  const session = await getSession()
  if (!session) return unauthorized()
  if (!isValidChatbotId(chatbotId)) {
    return { success: false, error: { code: "NOT_FOUND", message: "Chatbot not found." } }
  }

  const chatbot = await prisma.chatbot.findFirst({
    where: { id: chatbotId, userId: session.userId },
  })
  if (!chatbot) {
    return { success: false, error: { code: "NOT_FOUND", message: "Chatbot not found." } }
  }
  return { success: true, data: chatbot }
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
  const session = await getSession()
  if (!session) return unauthorized<UserChatbot>()

  if (typeof name !== "string") {
    return {
      success: false as const,
      error: { code: "INVALID_NAME", message: "Name must be between 1 and 100 characters." },
    }
  }
  const trimmedName = name.trim()
  if (!trimmedName || trimmedName.length > 100) {
    return {
      success: false as const,
      error: { code: "INVALID_NAME", message: "Name must be between 1 and 100 characters." },
    }
  }

  const chatbot = await prisma.chatbot.create({
    data: {
      userId: session.userId,
      name: trimmedName,
      agentName: "AI Assistant",
      welcomeMessage: "Hi! How can I help you today?",
    },
  })
  revalidatePath("/app")
  return { success: true as const, data: chatbot }
}

export async function updateUserChatbotAction(
  chatbotId: string,
  payload: UserChatbotUpdate,
): Promise<ApiResponse<UserChatbot>> {
  const session = await getSession()
  if (!session) return unauthorized()
  if (!isValidChatbotId(chatbotId)) {
    return { success: false, error: { code: "NOT_FOUND", message: "Chatbot not found." } }
  }
  if (!payload || typeof payload !== "object") {
    return { success: false, error: { code: "INVALID_INPUT", message: "Invalid chatbot settings." } }
  }

  const data: UserChatbotUpdate = {}
  if (payload.name !== undefined) {
    if (typeof payload.name !== "string") {
      return { success: false, error: { code: "INVALID_NAME", message: "Name must be a string." } }
    }
    const name = payload.name.trim()
    if (!name || name.length > 100) {
      return { success: false, error: { code: "INVALID_NAME", message: "Name must be between 1 and 100 characters." } }
    }
    data.name = name
  }
  if (payload.agentName !== undefined) {
    if (typeof payload.agentName !== "string") {
      return { success: false, error: { code: "INVALID_AGENT_NAME", message: "Agent name must be a string." } }
    }
    const agentName = payload.agentName.trim()
    if (!agentName || agentName.length > 100) {
      return { success: false, error: { code: "INVALID_AGENT_NAME", message: "Agent name must be between 1 and 100 characters." } }
    }
    data.agentName = agentName
  }
  if (payload.avatarUrl !== undefined) {
    if (payload.avatarUrl !== null && typeof payload.avatarUrl !== "string") {
      return { success: false, error: { code: "INVALID_AVATAR_URL", message: "Avatar URL must be a string." } }
    }
    const avatarUrl = payload.avatarUrl?.trim() || null
    if (avatarUrl && (!URL.canParse(avatarUrl) || !/^https?:\/\//i.test(avatarUrl))) {
      return { success: false, error: { code: "INVALID_AVATAR_URL", message: "Enter a valid avatar URL." } }
    }
    data.avatarUrl = avatarUrl
  }
  if (payload.welcomeMessage !== undefined) {
    if (payload.welcomeMessage !== null && typeof payload.welcomeMessage !== "string") {
      return { success: false, error: { code: "INVALID_WELCOME_MESSAGE", message: "Welcome message must be a string." } }
    }
    data.welcomeMessage = payload.welcomeMessage?.trim() || null
  }
  if (payload.allowedDomains !== undefined) {
    if (!Array.isArray(payload.allowedDomains) || payload.allowedDomains.some((domain) => typeof domain !== "string")) {
      return { success: false, error: { code: "INVALID_DOMAINS", message: "Allowed domains must be a list of strings." } }
    }
    data.allowedDomains = [...new Set(payload.allowedDomains.map((domain) => domain.trim()).filter(Boolean))]
  }
  if (payload.status !== undefined) {
    if (typeof payload.status !== "string") {
      return { success: false, error: { code: "INVALID_STATUS", message: "Status must be a string." } }
    }
    if (payload.status !== "active" && payload.status !== "paused") {
      return { success: false, error: { code: "INVALID_STATUS", message: "Status must be active or paused." } }
    }
    data.status = payload.status
  }
  if (Object.keys(data).length === 0) {
    return { success: false, error: { code: "EMPTY_UPDATE", message: "No chatbot changes were provided." } }
  }

  const updated = await prisma.chatbot.updateMany({
    where: { id: chatbotId, userId: session.userId },
    data,
  })
  if (updated.count === 0) {
    return { success: false, error: { code: "NOT_FOUND", message: "Chatbot not found." } }
  }

  const chatbot = await prisma.chatbot.findFirstOrThrow({
    where: { id: chatbotId, userId: session.userId },
  })
  revalidatePath("/app")
  revalidatePath(`/app/${chatbotId}`)
  return { success: true, data: chatbot }
}

export async function deleteUserChatbotAction(chatbotId: string): Promise<ApiResponse<{ id: string }>> {
  const session = await getSession()
  if (!session) return unauthorized()
  if (!isValidChatbotId(chatbotId)) {
    return { success: false, error: { code: "NOT_FOUND", message: "Chatbot not found." } }
  }

  const deleted = await prisma.chatbot.deleteMany({
    where: { id: chatbotId, userId: session.userId },
  })
  if (deleted.count === 0) {
    return { success: false, error: { code: "NOT_FOUND", message: "Chatbot not found." } }
  }

  revalidatePath("/app")
  return { success: true, data: { id: chatbotId } }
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
