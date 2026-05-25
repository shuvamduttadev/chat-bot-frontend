"use server"

import { revalidatePath } from "next/cache"
import type { ApiResponse } from "@/lib/api"
import { deleteChatbotFile, getChatbotFiles, uploadChatbotFiles } from "@/services/file.service"
import { ALLOWED_EXTS, type ChatbotFileResponse } from "@/types/file.types"

function extFromName(name: string): string {
  const idx = name.lastIndexOf(".")
  return idx >= 0 ? name.slice(idx + 1).toLowerCase() : ""
}

export async function getChatbotFilesAction(
  chatbotId: string
): Promise<ApiResponse<ChatbotFileResponse[]>> {
  return getChatbotFiles(chatbotId)
}

export async function uploadChatbotFilesAction(
  chatbotId: string,
  formData: FormData
): Promise<ApiResponse<Record<string, unknown>>> {
  const files = formData.getAll("files")
  if (!chatbotId) {
    return { success: false, error: { code: "VALIDATION", message: "chatbotId is required" } }
  }
  if (files.length === 0) {
    return { success: false, error: { code: "VALIDATION", message: "No files provided" } }
  }

  const allowedExts: readonly string[] = ALLOWED_EXTS
  for (const f of files) {
    const file = f as File
    const ext = extFromName(file.name ?? "")
    if (!allowedExts.includes(ext)) {
      return {
        success: false,
        error: {
          code: "VALIDATION",
          message: `Unsupported file type: .${ext || "unknown"}. Allowed: ${ALLOWED_EXTS.join(", ")}`,
        },
      }
    }
  }

  // Ensure the chatbot_id exists in the multipart payload (backend expects it).
  if (!formData.get("chatbot_id")) {
    formData.set("chatbot_id", chatbotId)
  }

  const res = await uploadChatbotFiles(formData)
  if (res.success) {
    revalidatePath(`/app/${chatbotId}/files`)
  }
  return res
}

export async function deleteChatbotFileAction(
  chatbotId: string,
  fileId: string
): Promise<ApiResponse<ChatbotFileResponse>> {
  if (!chatbotId) {
    return { success: false, error: { code: "VALIDATION", message: "chatbotId is required" } }
  }
  if (!fileId) {
    return { success: false, error: { code: "VALIDATION", message: "fileId is required" } }
  }

  const res = await deleteChatbotFile(chatbotId, fileId)
  if (res.success) {
    revalidatePath(`/app/${chatbotId}/files`)
  }
  return res
}
