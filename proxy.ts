// proxy.ts
import { jwtVerify } from "jose"
import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET)

function isAuthPage(pathname: string) {
  return (
    pathname === "/login" ||
    pathname.startsWith("/login/") ||
    pathname === "/signup" ||
    pathname.startsWith("/signup/")
  )
}

function isProtectedAppRoute(pathname: string) {
  return pathname === "/app" || pathname.startsWith("/app/")
}

async function verifyToken(token: string): Promise<boolean> {
  try {
    // console.log("SECRET:", process.env.JWT_SECRET)
    await jwtVerify(token, SECRET, {
      algorithms: ["HS256"],
    })
    return true
  } catch {
    return false
  }
}

// ✅ renamed from `middleware` to `proxy`
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get("access_token")?.value

  if (!token) {
    if (isProtectedAppRoute(pathname)) {
      if (request.method === "POST") {
        // Allow the Server Action to handle the unauthorized response and trigger client-side redirect
        return NextResponse.next()
      }
      return NextResponse.redirect(new URL("/login", request.url))
    }
    return NextResponse.next()
  }

  const isValid = await verifyToken(token)

  if (!isValid) {
    if (request.method === "POST") {
      // Allow the Server Action to handle the unauthorized response and trigger client-side redirect
      return NextResponse.next()
    }
    const res = NextResponse.redirect(new URL("/login", request.url))
    res.cookies.delete("access_token")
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