import { randomBytes } from "node:crypto"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function GET() {
  const clientId = process.env.GOOGLE_CLIENT_ID
  const appUrl = process.env.NEXT_PUBLIC_APP_URL
  if (!clientId || !appUrl) return new Response("Google sign-in is not configured.", { status: 503 })

  const state = randomBytes(32).toString("base64url")
  const nonce = randomBytes(32).toString("base64url")
  const cookieStore = await cookies()
  const options = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/api/auth/google", maxAge: 600 }
  cookieStore.set("google_oauth_state", state, options)
  cookieStore.set("google_oauth_nonce", nonce, options)

  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth")
  url.searchParams.set("client_id", clientId)
  url.searchParams.set("redirect_uri", new URL("/api/auth/google/callback", appUrl).toString())
  url.searchParams.set("response_type", "code")
  url.searchParams.set("scope", "openid email profile")
  url.searchParams.set("state", state)
  url.searchParams.set("nonce", nonce)
  return NextResponse.redirect(url)
}
