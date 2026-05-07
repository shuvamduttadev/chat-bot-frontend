import { backendPostForm } from "@/app/api/_backend/client"
import type { AuthTokenResponse, VerifyTokenResponse } from "@/app/api/_backend/types"

export async function backendRegisterWithEmail(params: {
  email: string
  password: string
  full_name?: string
}): Promise<AuthTokenResponse> {
  const form = new URLSearchParams()
  form.append("email", params.email)
  form.append("password", params.password)
  if (params.full_name && params.full_name.trim()) form.append("full_name", params.full_name.trim())
  return backendPostForm<AuthTokenResponse>("/v1/auth/register", form)
}

export async function backendLoginWithEmail(params: { email: string; password: string }): Promise<AuthTokenResponse> {
  const form = new URLSearchParams()
  form.append("email", params.email)
  form.append("password", params.password)
  return backendPostForm<AuthTokenResponse>("/v1/auth/login", form)
}

export async function backendVerifyToken(params: {
  token: string
  token_type?: string
}): Promise<VerifyTokenResponse> {
  const form = new URLSearchParams()
  form.append("token", params.token)
  if (params.token_type) form.append("token_type", params.token_type)
  return backendPostForm<VerifyTokenResponse>("/v1/auth/verify-token", form)
}

