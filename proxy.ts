import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

export function proxy(request: NextRequest) {
  // The app layout checks the session against the database before rendering.
  if (request.nextUrl.pathname.startsWith("/app") && !request.cookies.has("session_token") && request.method !== "POST") {
    return NextResponse.redirect(new URL("/login", request.url))
  }
  return NextResponse.next()
}

export const config = { matcher: ["/app/:path*"] }
