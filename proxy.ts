import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

const ACCESS_TOKEN_COOKIE = "access_token"

function getBackendBaseUrl() {
  return (process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000").replace(
    /\/+$/,
    ""
  )
}

async function verifyAccessToken(token: string): Promise<boolean> {
  const form = new URLSearchParams()
  form.append("token", token)
  form.append("token_type", "access")

  const res = await fetch(`${getBackendBaseUrl()}/v1/auth/verify-token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form,
    cache: "no-store",
  })

  if (!res.ok) return false
  const json = (await res.json().catch(() => null)) as null | { valid?: boolean }
  return Boolean(json?.valid)
}

function isAuthPage(pathname: string) {
  return pathname === "/login" || pathname.startsWith("/login/") || pathname === "/signup" || pathname.startsWith("/signup/")
}

function isProtectedAppRoute(pathname: string) {
  return pathname === "/app" || pathname.startsWith("/app/")
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value

  if (!token) {
    if (isProtectedAppRoute(pathname)) {
      return NextResponse.redirect(new URL("/login", request.url))
    }
    return NextResponse.next()
  }

  const isValid = await verifyAccessToken(token).catch(() => false)
  if (!isValid) {
    const res = NextResponse.redirect(new URL("/login", request.url))
    res.cookies.delete(ACCESS_TOKEN_COOKIE)
    return res
  }

  if (isAuthPage(pathname)) {
    return NextResponse.redirect(new URL("/app", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/app/:path*", "/login/:path*", "/signup/:path*"],
}

