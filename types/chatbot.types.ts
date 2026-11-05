export interface ChatbotResponse {
  id: string
  user_id: string
  name: string
  api_key: string
  status: string
  model_provider: string | null
  model_name: string | null
  model_region: string | null
  config_version: number
  auth_model: string
  auth_api_url: string | null
  allowed_origins: string | null
  response_source: string
  dynamic_user_fields: Record<string, unknown> | null
  created_at: string
  updated_at: string
  deleted_at: string | null

  // Backward compatibility fields
  ui_settings?: ChatbotUISettings | null
  behavior_settings?: ChatbotBehaviorSettings | null
}

export interface UserChatbot {
  id: string
  userId: string
  name: string
  agentName: string
  avatarUrl: string | null
  welcomeMessage: string | null
  allowedDomains: string[]
  status: string
  createdAt: Date
  updatedAt: Date
}

export type UserChatbotUpdate = Partial<
  Pick<UserChatbot, "name" | "agentName" | "avatarUrl" | "welcomeMessage" | "allowedDomains" | "status">
>

export interface ChatbotCreateRequest {
  name: string
  model_name?: string | null
  model_provider?: string | null
}

export interface ChatbotGeneralUpdate {
  name?: string | null
  status?: string | null
  model_provider?: string | null
  model_name?: string | null
  model_region?: string | null
  config_version?: number | null
  auth_model?: string | null
  auth_api_url?: string | null
  allowed_origins?: string | null
  response_source?: string | null
  dynamic_user_fields?: Record<string, unknown> | null
}

export interface ChatbotUISettings {
  id: string
  chatbot_id: string
  primary_color: string | null
  text_color: string | null

  brand_welcome_message: string | null
  brand_logo: string | null
  chat_button_icon_url: string | null
  agent_avatar_url: string | null

  hide_tooltip: boolean
  tooltip_text: string | null

  font_size: number | null
  font_family: string | null

  chat_height: number | null
  chat_width: number | null
  chat_icon_size: number | null

  allow_file_upload: boolean
  allow_voice_to_text: boolean
  input_placeholder: string | null

  default_tab: string | null
  show_window_expand_collapse: boolean
  show_feedback_button: boolean
  show_copy_button: boolean
  show_chat_menu: boolean
  allow_chat_conversation_share: boolean
  allow_chat_conversation_clear: boolean
  allow_chat_conversation_delete: boolean
  show_typing_indicator: boolean
  agent_default_message: string | null

  auto_open_mode: string
  auto_open_delay_seconds: number | null

  rtl_mode: boolean
  remove_branding: boolean
}

export interface ChatbotUIResponse {
  id: string
  chatbot_id: string
  primary_color: string
  text_color: string
  brand_welcome_message: string
  brand_logo: string | null
  tooltip_show: boolean
  tooltip_text: string
  font_size: number
  font_family: string
  chat_window_height: number
  chat_window_width: number
  chat_button_size: number
  chat_button_icon: string | null
  allow_file_upload: boolean
  allow_voice_to_text: boolean
  input_placeholder: string
  default_tab: string
  show_window_expand_button: boolean
  show_feedback_button: boolean
  show_copy_button: boolean
  show_chat_menu: boolean
  allow_chat_conversation_share: boolean
  allow_chat_conversation_clear: boolean
  allow_chat_conversation_delete: boolean
  show_typing_indicator: boolean
  agent_avatar_logo: string | null
  agent_default_message: string
  auto_open_mode: string
  auto_open_delay_seconds: number
  rtl_mode: boolean
  remove_branding: boolean
}

export interface ChatbotUIUpdateRequest {
  primary_color?: string | null
  text_color?: string | null
  brand_welcome_message?: string | null
  brand_logo?: string | null
  hide_tooltip?: boolean | null
  tooltip_text?: string | null
  font_size?: number | null
  font_family?: string | null
  chat_height?: number | null
  chat_width?: number | null
  chat_icon_size?: number | null
  chat_button_icon_url?: string | null
  agent_avatar_url?: string | null
  allow_file_upload?: boolean | null
  allow_voice_to_text?: boolean | null
  input_placeholder?: string | null
  default_tab?: string | null
  show_window_expand_collapse?: boolean | null
  show_feedback_button?: boolean | null
  show_copy_button?: boolean | null
  show_chat_menu?: boolean | null
  allow_chat_conversation_share?: boolean | null
  allow_chat_conversation_clear?: boolean | null
  allow_chat_conversation_delete?: boolean | null
  show_typing_indicator?: boolean | null
  agent_default_message?: string | null
  auto_open_mode?: string | null
  auto_open_delay_seconds?: number | null
  rtl_mode?: boolean | null
  remove_branding?: boolean | null
}

export interface ChatbotBehaviorSettings {
  id?: string
  tone: string | null
  language_proficiency: string | null
  personality_traits: string | null
  humor_level: string | null
  emotional_expression: string | null
  response_complexity: string | null

  input_language: string | null
  output_language: string | null

  temperature: number
  top_p: number
  max_tokens: number

  response_source: string
  enable_advanced_reasoning: boolean
  system_role: string | null
  persona_prompt: string | null
  disable_auto_suggest_questions: boolean
  no_answer_message: string | null
}

export type ChatbotUISettingsUpdate = Partial<ChatbotUISettings>
export type ChatbotBehaviorSettingsUpdate = Partial<ChatbotBehaviorSettings>
