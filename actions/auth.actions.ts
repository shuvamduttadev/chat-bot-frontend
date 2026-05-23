"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { login, register, getCurrentUser } from "@/services/auth.service"

export type AuthActionState =
  | { ok: true }
  | {
      ok: false
      message: string
      fieldErrors?: Partial<
        Record<
          "name" | "email" | "password" | "confirmPassword",
          string
        >
      >
    }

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

  const fieldErrors: NonNullable<
    Exclude<AuthActionState, { ok: true }>["fieldErrors"]
  > = {}

  if (!email) fieldErrors.email = "Email is required."
  if (!password) fieldErrors.password = "Password is required."

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors,
    }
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
  const fullName = String(formData.get("name") || "").trim()
  const email = String(formData.get("email") || "").trim()
  const password = String(formData.get("password") || "")
  const confirmPassword = String(
    formData.get("confirmPassword") || ""
  )

  const fieldErrors: NonNullable<
    Exclude<AuthActionState, { ok: true }>["fieldErrors"]
  > = {}

  if (!fullName) fieldErrors.name = "Full name is required."
  if (!email) fieldErrors.email = "Email is required."
  if (!password) fieldErrors.password = "Password is required."
  if (!confirmPassword)
    fieldErrors.confirmPassword = "Please confirm your password."
  if (password && confirmPassword && password !== confirmPassword) {
    fieldErrors.confirmPassword = "Passwords do not match."
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors,
    }
  }

  const response = await register({
    email,
    password,
    full_name: fullName,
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
