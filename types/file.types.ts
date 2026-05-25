export type ChatbotFileStatus =
  | "Processing"
  | "Indexed"
  | "Failed"
  | "Deleted"
  | "Uploaded"
  | string

export type ChatbotFileResponse = {
  id?: string
  chatbot_id?: string

  // name / filename
  name?: string
  original_file_name?: string
  filename?: string
  file_name?: string

  // type / extension
  type?: string
  file_type?: string
  extension?: string
  ext?: string

  // size
  size?: number
  size_bytes?: number
  bytes?: number

  // timestamps
  created_at?: string
  uploaded_at?: string
  updated_at?: string

  // status / misc
  status?: ChatbotFileStatus
  url?: string
  file_url?: string
}

export const ALLOWED_EXTS = ["pdf", "doc", "docx", "txt"] as const
export type AllowedExt = (typeof ALLOWED_EXTS)[number]
