import { NextResponse } from "next/server"
import { backendLoginWithEmail } from "@/app/api/_backend/auth"
import { BackendApiError } from "@/app/api/_backend/types"

const ACCESS_TOKEN_COOKIE = "access_token"

export async function POST(request: Request) {
  const formData = await request.formData()
  const email = String(formData.get("email") || "").trim()
  const password = String(formData.get("password") || "")
  const remember = String(formData.get("remember") || "") === "on"

  if (!email || !password) {
    return NextResponse.json({ detail: "Email and password are required." }, { status: 400 })
  }

  try {
    const auth = await backendLoginWithEmail({ email, password })
    const response = NextResponse.json(auth, { status: 200 })

    response.cookies.set(ACCESS_TOKEN_COOKIE, auth.access_token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      ...(remember ? { maxAge: auth.expires_in_minutes * 60 } : {}),
    })

    return response
  } catch (err: unknown) {
    if (err instanceof BackendApiError) {
      return NextResponse.json({ detail: err.message }, { status: err.status })
    }
    return NextResponse.json({ detail: "Login failed." }, { status: 500 })
  }
}
