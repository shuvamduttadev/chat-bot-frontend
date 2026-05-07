import { NextResponse } from "next/server"
import { backendRegisterWithEmail } from "@/app/api/_backend/auth"
import { BackendApiError } from "@/app/api/_backend/types"

const ACCESS_TOKEN_COOKIE = "access_token"

export async function POST(request: Request) {
  const formData = await request.formData()
  const email = String(formData.get("email") || "").trim()
  const password = String(formData.get("password") || "")
  const fullName = String(formData.get("full_name") || "").trim()

  if (!email || !password) {
    return NextResponse.json({ detail: "Email and password are required." }, { status: 400 })
  }

  try {
    const auth = await backendRegisterWithEmail({ email, password, full_name: fullName || undefined })
    const response = NextResponse.json(auth, { status: 201 })

    response.cookies.set(ACCESS_TOKEN_COOKIE, auth.access_token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    })

    return response
  } catch (err: unknown) {
    if (err instanceof BackendApiError) {
      return NextResponse.json({ detail: err.message }, { status: err.status })
    }
    return NextResponse.json({ detail: "Registration failed." }, { status: 500 })
  }
}
