"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import {
  backendLoginWithEmail,
  backendRegisterWithEmail,
  backendVerifyToken,
} from "@/app/api/_backend/auth"
import { BackendApiError } from "@/app/api/_backend/types"

export type AuthActionState =
  | { ok: true }
  | { ok: false; message: string }

const ACCESS_TOKEN_COOKIE = "access_token"

/* -------------------------------------------------------------------------- */
/*                                Cookie Helper                               */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/*                                   Logout                                   */
/* -------------------------------------------------------------------------- */

export async function logoutAction() {
  const cookieStore = await cookies()
  cookieStore.delete(ACCESS_TOKEN_COOKIE)
  redirect("/login")
}

/* -------------------------------------------------------------------------- */
/*                                    Login                                   */
/* -------------------------------------------------------------------------- */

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

  let auth

  try {
    auth = await backendLoginWithEmail({ email, password })
  } catch (err: unknown) {
    if (err instanceof BackendApiError) {
      return { ok: false, message: err.message }
    }
    return { ok: false, message: "Login failed. Please try again." }
  }

  await setAccessTokenCookie(auth.access_token, {
    maxAge: remember ? auth.expires_in_minutes * 60 : undefined,
  })

  // ✅ OUTSIDE try/catch
  redirect("/app")
}

/* -------------------------------------------------------------------------- */
/*                                   Signup                                   */
/* -------------------------------------------------------------------------- */

export async function signupAction(
  _prev: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const firstName = String(formData.get("firstName") || "").trim()
  const lastName = String(formData.get("lastName") || "").trim()
  const email = String(formData.get("email") || "").trim()
  const password = String(formData.get("password") || "")
  const confirmPassword = String(formData.get("confirmPassword") || "")
  const agreeToTerms = String(formData.get("terms") || "") === "on"

  if (!agreeToTerms) {
    return { ok: false, message: "You must agree to the terms and conditions." }
  }

  if (!email || !password) {
    return { ok: false, message: "Email and password are required." }
  }

  if (password !== confirmPassword) {
    return { ok: false, message: "Passwords do not match." }
  }

  const fullName = `${firstName} ${lastName}`.trim()

  try {
    const auth = await backendRegisterWithEmail({
      email,
      password,
      full_name: fullName || undefined,
    })

    await setAccessTokenCookie(auth.access_token)

    redirect("/app")
  } catch (err: unknown) {
    if (err instanceof BackendApiError) {
      return { ok: false, message: err.message }
    }

    return { ok: false, message: "Registration failed. Please try again." }
  }
}

/* -------------------------------------------------------------------------- */
/*                              Session Verification                          */
/* -------------------------------------------------------------------------- */

export async function verifySessionOrNull(): Promise<{ accessToken: string } | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value

  if (!token) return null

  const verified = await backendVerifyToken({
    token,
    token_type: "access",
  })

  if (!verified.valid) {
    cookieStore.delete(ACCESS_TOKEN_COOKIE)
    return null
  }

  return { accessToken: token }
}