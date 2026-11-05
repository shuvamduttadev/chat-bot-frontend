import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session-token"

export async function proxy(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value
  const isAuthenticated = token ? Boolean(await verifySessionToken(token)) : false
  const pathname = request.nextUrl.pathname
  const isAuthPage = ["/login", "/signup"].some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  )

  let response: NextResponse
  if (isAuthPage && isAuthenticated) {
    response = NextResponse.redirect(new URL("/app", request.url))
  } else if (pathname.startsWith("/app") && !isAuthenticated && request.method !== "POST") {
    response = NextResponse.redirect(new URL("/login", request.url))
  } else {
    response = NextResponse.next()
  }

  if (token && !isAuthenticated) response.cookies.delete(SESSION_COOKIE)
  return response
}

export const config = { matcher: ["/app/:path*", "/login/:path*", "/signup/:path*"] }
