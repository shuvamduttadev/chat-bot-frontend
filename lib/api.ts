import { cookies } from "next/headers"

type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue }

export type RequestOptions = {
  method?: string
  body?: unknown
  headers?: Record<string, string>
  cache?: RequestCache
  tags?: string[]
  token?: string
  tokenCookieName?: string
}

export function getApiBaseUrl() {
  return (process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000").replace(
    /\/+$/,
    ""
  )
}

function getErrorMessage(payload: unknown): string {
  if (!payload || typeof payload !== "object") return "Something went wrong"
  const maybeDetail = (payload as { detail?: unknown }).detail
  if (typeof maybeDetail === "string" && maybeDetail.trim()) return maybeDetail
  if (Array.isArray(maybeDetail) && maybeDetail.length > 0) {
    const first = maybeDetail[0] as { msg?: unknown }
    if (typeof first?.msg === "string" && first.msg.trim()) return first.msg
  }
  return "Something went wrong"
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
): Promise<{ data: T | null; error: string | null }> {
  const { method = "GET", body, headers = {}, cache = "no-store", tags, token, tokenCookieName = "access_token" } =
    options

  const baseUrl = getApiBaseUrl()

  const cookieStore = await cookies()
  const cookieToken = cookieStore.get(tokenCookieName)?.value
  const authToken = token ?? cookieToken

  const isUrlEncodedBody = body instanceof URLSearchParams

  const res = await fetch(`${baseUrl}${endpoint}`, {
    method,
    headers: {
      ...(isUrlEncodedBody ? { "Content-Type": "application/x-www-form-urlencoded" } : { "Content-Type": "application/json" }),
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...headers,
    },
    body: body
      ? isUrlEncodedBody
        ? body
        : JSON.stringify(body)
      : undefined,
    cache,
    ...(tags ? { next: { tags } } : {}),
  })

  const payload = await safeReadJson(res)

  if (!res.ok) {
    return { data: null, error: getErrorMessage(payload) }
  }

  return { data: payload as T, error: null }
}

