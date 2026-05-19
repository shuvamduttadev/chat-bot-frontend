import { apiClient, type ApiResponse } from "@/lib/api"
import type {
  ChatbotResponse,
  ChatbotCreateRequest,
  ChatbotGeneralUpdate,
  ChatbotUISettingsUpdate,
  ChatbotBehaviorSettingsUpdate,
  ChatbotUIResponse,
  ChatbotUIUpdateRequest,
  ChatbotUISettings,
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
  if (params.model_name !== undefined && params.model_name !== null) {
    form.append("model_name", params.model_name)
  }
  if (params.model_provider !== undefined && params.model_provider !== null) {
    form.append("model_provider", params.model_provider)
  }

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
    method: "PUT",
    body: payload,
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
): Promise<ApiResponse<ChatbotUISettings>> {
  const response = await apiClient<ChatbotUIResponse>(`/v1/chatbot/appearance/${chatbotId}`, {
    method: "GET",
  })

  if (!response.success) return response

  const data = response.data
  const mapped: ChatbotUISettings = {
    id: data.id,
    chatbot_id: data.chatbot_id,
    primary_color: data.primary_color,
    text_color: data.text_color,
    brand_welcome_message: data.brand_welcome_message,
    brand_logo_url: data.brand_logo,
    chat_button_icon_url: data.chat_button_icon,
    agent_avatar_url: data.agent_avatar_logo,
    hide_tooltip: !data.tooltip_show,
    tooltip_text: data.tooltip_text,
    font_size: data.font_size,
    font_family: data.font_family,
    chat_height: data.chat_window_height,
    chat_width: data.chat_window_width,
    chat_icon_size: data.chat_button_size,
    allow_file_upload: data.allow_file_upload,
    allow_voice_to_text: data.allow_voice_to_text,
    input_placeholder: data.input_placeholder,
    default_tab: data.default_tab,
    show_window_expand_collapse: data.show_window_expand_button,
    show_feedback_button: data.show_feedback_button,
    show_copy_button: data.show_copy_button,
    show_chat_menu: data.show_chat_menu,
    allow_chat_conversation_share: data.allow_chat_conversation_share,
    allow_chat_conversation_clear: data.allow_chat_conversation_clear,
    allow_chat_conversation_delete: data.allow_chat_conversation_delete,
    show_typing_indicator: data.show_typing_indicator,
    agent_default_message: data.agent_default_message,
    auto_open_mode: data.auto_open_mode,
    auto_open_delay_seconds: data.auto_open_delay_seconds,
    rtl_mode: data.rtl_mode,
    remove_branding: data.remove_branding,
  }

  return {
    success: true,
    data: mapped,
  }
}

export async function updateChatbotAppearance(
  chatbotId: string,
  payload: ChatbotUISettingsUpdate
): Promise<ApiResponse<ChatbotUISettings>> {
  const mapped: ChatbotUIUpdateRequest = {}

  if (payload.primary_color !== undefined) mapped.primary_color = payload.primary_color
  if (payload.text_color !== undefined) mapped.text_color = payload.text_color
  if (payload.brand_welcome_message !== undefined) {
    mapped.brand_welcome_message = payload.brand_welcome_message
  }
  if (payload.brand_logo_url !== undefined) mapped.brand_logo_url = payload.brand_logo_url
  if (payload.chat_button_icon_url !== undefined) {
    mapped.chat_button_icon_url = payload.chat_button_icon_url
  }
  if (payload.agent_avatar_url !== undefined) mapped.agent_avatar_url = payload.agent_avatar_url
  
  if (payload.hide_tooltip !== undefined) mapped.hide_tooltip = payload.hide_tooltip
  if (payload.tooltip_text !== undefined) mapped.tooltip_text = payload.tooltip_text
  if (payload.font_size !== undefined) mapped.font_size = payload.font_size
  if (payload.font_family !== undefined) mapped.font_family = payload.font_family
  if (payload.chat_height !== undefined) mapped.chat_height = payload.chat_height
  if (payload.chat_width !== undefined) mapped.chat_width = payload.chat_width
  if (payload.chat_icon_size !== undefined) mapped.chat_icon_size = payload.chat_icon_size
  if (payload.allow_file_upload !== undefined) mapped.allow_file_upload = payload.allow_file_upload
  if (payload.allow_voice_to_text !== undefined) mapped.allow_voice_to_text = payload.allow_voice_to_text
  if (payload.input_placeholder !== undefined) mapped.input_placeholder = payload.input_placeholder
  if (payload.default_tab !== undefined) mapped.default_tab = payload.default_tab
  if (payload.show_window_expand_collapse !== undefined) {
    mapped.show_window_expand_collapse = payload.show_window_expand_collapse
  }
  if (payload.show_feedback_button !== undefined) mapped.show_feedback_button = payload.show_feedback_button
  if (payload.show_copy_button !== undefined) mapped.show_copy_button = payload.show_copy_button
  if (payload.show_chat_menu !== undefined) mapped.show_chat_menu = payload.show_chat_menu
  if (payload.allow_chat_conversation_share !== undefined) {
    mapped.allow_chat_conversation_share = payload.allow_chat_conversation_share
  }
  if (payload.allow_chat_conversation_clear !== undefined) {
    mapped.allow_chat_conversation_clear = payload.allow_chat_conversation_clear
  }
  if (payload.allow_chat_conversation_delete !== undefined) {
    mapped.allow_chat_conversation_delete = payload.allow_chat_conversation_delete
  }
  if (payload.show_typing_indicator !== undefined) mapped.show_typing_indicator = payload.show_typing_indicator
  if (payload.agent_default_message !== undefined) mapped.agent_default_message = payload.agent_default_message
  if (payload.auto_open_mode !== undefined) mapped.auto_open_mode = payload.auto_open_mode
  if (payload.auto_open_delay_seconds !== undefined) {
    mapped.auto_open_delay_seconds = payload.auto_open_delay_seconds
  }
  if (payload.rtl_mode !== undefined) mapped.rtl_mode = payload.rtl_mode
  if (payload.remove_branding !== undefined) mapped.remove_branding = payload.remove_branding

  const response = await apiClient<ChatbotUIResponse>(`/v1/chatbot/appearance/${chatbotId}`, {
    method: "PUT",
    body: mapped,
  })

  if (!response.success) return response

  const data = response.data
  const mappedRes: ChatbotUISettings = {
    id: data.id,
    chatbot_id: data.chatbot_id,
    primary_color: data.primary_color,
    text_color: data.text_color,
    brand_welcome_message: data.brand_welcome_message,
    brand_logo_url: data.brand_logo,
    chat_button_icon_url: data.chat_button_icon,
    agent_avatar_url: data.agent_avatar_logo,
    hide_tooltip: !data.tooltip_show,
    tooltip_text: data.tooltip_text,
    font_size: data.font_size,
    font_family: data.font_family,
    chat_height: data.chat_window_height,
    chat_width: data.chat_window_width,
    chat_icon_size: data.chat_button_size,
    allow_file_upload: data.allow_file_upload,
    allow_voice_to_text: data.allow_voice_to_text,
    input_placeholder: data.input_placeholder,
    default_tab: data.default_tab,
    show_window_expand_collapse: data.show_window_expand_button,
    show_feedback_button: data.show_feedback_button,
    show_copy_button: data.show_copy_button,
    show_chat_menu: data.show_chat_menu,
    allow_chat_conversation_share: data.allow_chat_conversation_share,
    allow_chat_conversation_clear: data.allow_chat_conversation_clear,
    allow_chat_conversation_delete: data.allow_chat_conversation_delete,
    show_typing_indicator: data.show_typing_indicator,
    agent_default_message: data.agent_default_message,
    auto_open_mode: data.auto_open_mode,
    auto_open_delay_seconds: data.auto_open_delay_seconds,
    rtl_mode: data.rtl_mode,
    remove_branding: data.remove_branding,
  }

  return {
    success: true,
    data: mappedRes,
  }
}
