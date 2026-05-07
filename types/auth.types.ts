import type { User } from "@/types/user.types"

export interface AuthTokenResponse {
  access_token: string
  token_type?: string
  expires_in_minutes: number
  user: User
}

export interface VerifyTokenResponse {
  valid: boolean
  token_type: string
  payload: Record<string, unknown>
}

