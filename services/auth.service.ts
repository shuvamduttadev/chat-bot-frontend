import { apiClient } from "@/lib/api"
import type { AuthTokenResponse, VerifyTokenResponse } from "@/types/auth.types"

export async function register(params: {
  email: string
  password: string
  full_name?: string
}): Promise<{ data: AuthTokenResponse | null; error: string | null }> {
  const form = new URLSearchParams()
  form.append("email", params.email)
  form.append("password", params.password)
  if (params.full_name && params.full_name.trim()) form.append("full_name", params.full_name.trim())
  return apiClient<AuthTokenResponse>("/v1/auth/register", { method: "POST", body: form })
}

export async function login(params: {
  email: string
  password: string
}): Promise<{ data: AuthTokenResponse | null; error: string | null }> {
  const form = new URLSearchParams()
  form.append("email", params.email)
  form.append("password", params.password)
  return apiClient<AuthTokenResponse>("/v1/auth/login", { method: "POST", body: form })
}

export async function verifyToken(params: {
  token: string
  token_type?: string
}): Promise<{ data: VerifyTokenResponse | null; error: string | null }> {
  const form = new URLSearchParams()
  form.append("token", params.token)
  if (params.token_type) form.append("token_type", params.token_type)
  return apiClient<VerifyTokenResponse>("/v1/auth/verify-token", { method: "POST", body: form })
}

