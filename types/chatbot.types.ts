export interface ChatbotResponse {
  id: string
  name: string
  status: string
  model_name: string | null
  model_provider: string | null
  api_key: string
  config_version: number
  created_at: string
  updated_at: string
  ui_settings: ChatbotUISettings | null
  behavior_settings: ChatbotBehaviorSettings | null
}

export interface ChatbotCreateRequest {
  name: string
}

export interface ChatbotGeneralUpdate {
  name?: string
  status?: string
  model_name?: string | null
  model_provider?: string | null
}

export interface ChatbotUISettings {
  id: string
  chatbot_id: string
  primary_color: string | null
  text_color: string | null

  brand_welcome_message: string | null
  brand_logo_url: string | null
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

export type ChatbotUIResponse = ChatbotUISettings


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
