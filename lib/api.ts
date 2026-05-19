import { cookies } from "next/headers"

type JsonValue =
  | null
  | boolean
  | number
  | string
  | JsonValue[]
  | { [key: string]: JsonValue }

export type RequestOptions = {
  method?: string
  body?: unknown
  headers?: Record<string, string>
  cache?: RequestCache
  tags?: string[]
  token?: string
  tokenCookieName?: string
}

export type ApiResponse<T> =
  | {
      success: true
      data: T
      message?: string
    }
  | {
      success: false
      error: {
        code: string
        message: string
        details?: unknown
      }
    }

export function getApiBaseUrl() {
  return (
    process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    "http://localhost:8000"
  ).replace(/\/+$/, "")
}

async function safeReadJson(res: Response): Promise<JsonValue | null> {
  try {
    return (await res.json()) as JsonValue
  } catch {
    return null
  }
}

export async function apiClient<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<ApiResponse<T>> {
  const {
    method = "GET",
    body,
    headers = {},
    cache = "no-store",
    tags,
    token,
    tokenCookieName = "access_token",
  } = options

  const baseUrl = getApiBaseUrl()

  const cookieStore = await cookies()
  const cookieToken = cookieStore.get(tokenCookieName)?.value
  const authToken = token ?? cookieToken

  const isUrlEncodedBody = body instanceof URLSearchParams
  const isFormData = body instanceof FormData

  const res = await fetch(`${baseUrl}${endpoint}`, {
    method,
    headers: {
      ...(isUrlEncodedBody
        ? { "Content-Type": "application/x-www-form-urlencoded" }
        : isFormData
        ? {}
        : body
        ? { "Content-Type": "application/json" }
        : {}),
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...headers,
    },
    body: body
      ? isUrlEncodedBody || isFormData
        ? body
        : JSON.stringify(body)
      : undefined,
    cache,
    ...(tags ? { next: { tags } } : {}),
  })

  const payload = await safeReadJson(res)

  // Check for 401 Unauthorized or explicit invalid token errors early to handle session expiration uniformly.
  // We ignore /auth/login and /auth/register to allow incorrect email or password errors to propagate.
  const isAuthRequest = endpoint.includes("/auth/login") || endpoint.includes("/auth/register")
  const payloadObj = payload as any
  const isUnauthorized =
    !isAuthRequest &&
    (res.status === 401 ||
      (payloadObj &&
        typeof payloadObj === "object" &&
        "success" in payloadObj &&
        !payloadObj.success &&
        payloadObj.error &&
        (payloadObj.error.code === "UNAUTHORIZED" ||
          payloadObj.error.code === "INVALID_TOKEN")))

  if (isUnauthorized) {
    try {
      const cookieStore = await cookies()
      cookieStore.delete(tokenCookieName)
    } catch {
      // Silently ignore if cookies cannot be modified during render
    }
    return {
      success: false,
      error: {
        code: "UNAUTHORIZED",
        message: "Session expired. Please log in again.",
      },
    }
  }

  // 🔥 If server didn't return JSON
  if (!payload || typeof payload !== "object") {
    return {
      success: false,
      error: {
        code: "INVALID_RESPONSE",
        message: "Invalid server response",
      },
    }
  }

  // 🔥 If backend already returns { success: ... }
  if ("success" in payload) {
    return payload as ApiResponse<T>
  }

  // 🔥 Fallback for unexpected structure
  if (!res.ok) {
    return {
      success: false,
      error: {
        code: "HTTP_ERROR",
        message: res.statusText || "Request failed",
      },
    }
  }

  return {
    success: true,
    data: payload as T,
  }
}