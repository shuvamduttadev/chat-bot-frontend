"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { login, register, getCurrentUser } from "@/services/auth.service"

export type AuthActionState =
  | { ok: true }
  | { ok: false; message: string }

const ACCESS_TOKEN_COOKIE = "access_token"

/* ------------------------------------------------ */
/* SET COOKIE */
/* ------------------------------------------------ */

async function setAccessTokenCookie(
  token: string,
  options?: { maxAge?: number }
) {
  const cookieStore = await cookies()

  cookieStore.set(ACCESS_TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    ...(options?.maxAge ? { maxAge: options.maxAge } : {}),
  })
}

/* ------------------------------------------------ */
/* LOGOUT */
/* ------------------------------------------------ */

export async function logoutAction() {
  const cookieStore = await cookies()
  cookieStore.delete(ACCESS_TOKEN_COOKIE)
  redirect("/login")
}

/* ------------------------------------------------ */
/* LOGIN */
/* ------------------------------------------------ */

export async function loginAction(
  _prev: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const email = String(formData.get("email") || "").trim()
  const password = String(formData.get("password") || "")
  const remember = String(formData.get("remember") || "") === "on"

  if (!email || !password) {
    return { ok: false, message: "Email and password are required." }
  }

  const response = await login({ email, password })

  console.log("Login response:", response)

  if (!response.success) {
    return {
      ok: false,
      message:
        response.error?.message ??
        "Login failed. Please try again.",
    }
  }

  await setAccessTokenCookie(response.data.access_token, {
    maxAge: remember
      ? response.data.expires_in_minutes * 60
      : undefined,
  })

  redirect("/app")
}

/* ------------------------------------------------ */
/* SIGNUP */
/* ------------------------------------------------ */

export async function signupAction(
  _prev: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const firstName = String(formData.get("firstName") || "").trim()
  const lastName = String(formData.get("lastName") || "").trim()
  const email = String(formData.get("email") || "").trim()
  const password = String(formData.get("password") || "")
  const confirmPassword = String(
    formData.get("confirmPassword") || ""
  )
  const agreeToTerms =
    String(formData.get("terms") || "") === "on"

  if (!agreeToTerms) {
    return {
      ok: false,
      message:
        "You must agree to the terms and conditions.",
    }
  }

  if (!email || !password) {
    return {
      ok: false,
      message: "Email and password are required.",
    }
  }

  if (password !== confirmPassword) {
    return {
      ok: false,
      message: "Passwords do not match.",
    }
  }

  const fullName = `${firstName} ${lastName}`.trim()

  const response = await register({
    email,
    password,
    full_name: fullName || undefined,
  })

  if (!response.success) {
    return {
      ok: false,
      message:
        response.error?.message ??
        "Registration failed. Please try again.",
    }
  }

  await setAccessTokenCookie(
    response.data.access_token
  )

  redirect("/app")
}

/* ------------------------------------------------ */
/* VERIFY SESSION */
/* ------------------------------------------------ */

export async function verifySessionOrNull(): Promise<{
  accessToken: string
} | null> {
  const cookieStore = await cookies()
  const token =
    cookieStore.get(ACCESS_TOKEN_COOKIE)?.value

  if (!token) return null

  const response = await getCurrentUser()

  if (!response.success) {
    try {
      cookieStore.delete(ACCESS_TOKEN_COOKIE)
    } catch {
      // Silently ignore if cookies cannot be modified during render
    }
    return null
  }

  return { accessToken: token }
}