type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue }

export function getBackendBaseUrl() {
  return (process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000").replace(
    /\/+$/,
    ""
  )
}

async function safeReadJson(response: Response): Promise<JsonValue | null> {
  try {
    return (await response.json()) as JsonValue
  } catch {
    return null
  }
}

function getErrorMessage(payload: unknown): string {
  if (!payload || typeof payload !== "object") return "Request failed"
  const maybeDetail = (payload as { detail?: unknown }).detail
  if (typeof maybeDetail === "string" && maybeDetail.trim()) return maybeDetail
  if (Array.isArray(maybeDetail) && maybeDetail.length > 0) {
    const first = maybeDetail[0] as { msg?: unknown }
    if (typeof first?.msg === "string" && first.msg.trim()) return first.msg
  }
  return "Request failed"
}

export async function backendPostForm<TResponse>(path: string, form: URLSearchParams): Promise<TResponse> {
  const base = getBackendBaseUrl()
  console.log("Making POST request to backend:", { url: `${base}${path}`, form: Object.fromEntries(form.entries()) })
  const response = await fetch(`${base}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form,
    cache: "no-store",
  })

  const payload = await response.json()
  console.log("Response from backend:", { path, payload })
  if (!response.ok) {
    const { BackendApiError } = await import("./types")
    throw new BackendApiError(getErrorMessage(payload), response.status, payload)
  }
  return payload as TResponse
}

