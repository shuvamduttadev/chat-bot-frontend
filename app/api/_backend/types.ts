export interface UserResponse {
  id: string
  email: string
  full_name?: string | null
  is_active: boolean
  is_verified: boolean
  is_superuser: boolean
}

export interface AuthTokenResponse {
  access_token: string
  token_type?: string
  expires_in_minutes: number
  user: UserResponse
}

export interface VerifyTokenResponse {
  valid: boolean
  token_type: string
  payload: Record<string, unknown>
}

export class BackendApiError extends Error {
  status: number
  payload: unknown

  constructor(message: string, status: number, payload: unknown) {
    super(message)
    this.name = "BackendApiError"
    this.status = status
    this.payload = payload
  }
}

