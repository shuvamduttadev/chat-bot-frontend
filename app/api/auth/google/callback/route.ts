import { createRemoteJWKSet, jwtVerify } from "jose"
import { cookies } from "next/headers"
import { NextRequest, NextResponse } from "next/server"
import { createSession } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

const googleKeys = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"))

export async function GET(request: NextRequest) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL
  const clientId = process.env.GOOGLE_CLIENT_ID
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET
  if (!appUrl || !clientId || !clientSecret) return new Response("Google sign-in is not configured.", { status: 503 })

  const cookieStore = await cookies()
  const state = cookieStore.get("google_oauth_state")?.value
  const nonce = cookieStore.get("google_oauth_nonce")?.value
  cookieStore.delete("google_oauth_state")
  cookieStore.delete("google_oauth_nonce")
  const code = request.nextUrl.searchParams.get("code")
  if (!state || !nonce || !code || request.nextUrl.searchParams.get("state") !== state) {
    return NextResponse.redirect(new URL("/login?oauth_error=invalid_state", appUrl))
  }

  try {
    const response = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: new URL("/api/auth/google/callback", appUrl).toString(),
        grant_type: "authorization_code",
      }),
      cache: "no-store",
    })
    if (!response.ok) throw new Error("Token exchange failed")
    const token = await response.json() as { id_token?: string }
    if (!token.id_token) throw new Error("Missing ID token")
    const { payload } = await jwtVerify(token.id_token, googleKeys, {
      issuer: ["https://accounts.google.com", "accounts.google.com"],
      audience: clientId,
      algorithms: ["RS256"],
    })
    if (payload.nonce !== nonce || payload.email_verified !== true || typeof payload.email !== "string" || typeof payload.sub !== "string") {
      throw new Error("Invalid Google identity")
    }
    const email = payload.email.toLowerCase()
    let user = await prisma.user.findUnique({ where: { googleId: payload.sub } })
    if (!user) {
      // Existing password accounts require an explicit account-linking flow.
      if (await prisma.user.findUnique({ where: { email } })) {
        return NextResponse.redirect(new URL("/login?oauth_error=account_exists", appUrl))
      }
      user = await prisma.user.create({ data: { googleId: payload.sub, email } })
    }
    await createSession(user.id)
    return NextResponse.redirect(new URL("/app", appUrl))
  } catch {
    return NextResponse.redirect(new URL("/login?oauth_error=google_failed", appUrl))
  }
}
