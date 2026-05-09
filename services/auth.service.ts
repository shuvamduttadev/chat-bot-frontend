import { apiClient, type ApiResponse } from "@/lib/api"
import type {
  AuthTokenResponse,
  VerifyTokenResponse,
} from "@/types/auth.types"

/* ------------------------------------------------ */
/* REGISTER */
/* ------------------------------------------------ */

export async function register(params: {
  email: string
  password: string
  full_name?: string
}): Promise<ApiResponse<AuthTokenResponse>> {
  const form = new FormData()

  form.append("email", params.email)
  form.append("password", params.password)

  if (params.full_name?.trim()) {
    form.append("full_name", params.full_name.trim())
  }

  return apiClient<AuthTokenResponse>("/v1/auth/register", {
    method: "POST",
    body: form,
  })
}

/* ------------------------------------------------ */
/* LOGIN */
/* ------------------------------------------------ */

export async function login(params: {
  email: string
  password: string
}): Promise<ApiResponse<AuthTokenResponse>> {
  const form = new FormData()

  form.append("email", params.email)
  form.append("password", params.password)

  return apiClient<AuthTokenResponse>("/v1/auth/login", {
    method: "POST",
    body: form,
  })
}

/* ------------------------------------------------ */
/* VERIFY TOKEN */
/* ------------------------------------------------ */

export async function verifyToken(params: {
  token: string
  token_type?: string
}): Promise<ApiResponse<VerifyTokenResponse>> {
  const form = new URLSearchParams()

  form.append("token", params.token)

  if (params.token_type) {
    form.append("token_type", params.token_type)
  }

  return apiClient<VerifyTokenResponse>("/v1/auth/verify-token", {
    method: "POST",
    body: form,
  })
}