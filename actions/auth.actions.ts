"use server"

import { compare, hash } from "bcryptjs"
import { redirect } from "next/navigation"
import { Prisma } from "@/generated/prisma/client"
import { createSession, deleteSession } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export type AuthActionState =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: Partial<Record<"email" | "password", string>> }

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function loginAction(_previous: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const password = String(formData.get("password") ?? "")
  const fieldErrors: NonNullable<Extract<AuthActionState, { ok: false }>["fieldErrors"]> = {}
  if (!email) fieldErrors.email = "Email is required."
  else if (!emailPattern.test(email) || email.length > 254) fieldErrors.email = "Enter a valid email."
  if (!password) fieldErrors.password = "Password is required."
  if (Object.keys(fieldErrors).length) {
    return { ok: false, message: "Please fix the highlighted fields.", fieldErrors }
  }
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user?.passwordHash || !(await compare(password, user.passwordHash))) {
    return { ok: false, message: "Invalid email or password." }
  }
  await createSession(user.id)
  redirect("/app")
}

export async function signupAction(_previous: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const password = String(formData.get("password") ?? "")
  const fieldErrors: NonNullable<Extract<AuthActionState, { ok: false }>["fieldErrors"]> = {}
  if (!email) fieldErrors.email = "Email is required."
  else if (!emailPattern.test(email) || email.length > 254) fieldErrors.email = "Enter a valid email."
  if (!password) fieldErrors.password = "Password is required."
  else if (password.length < 12) fieldErrors.password = "Use at least 12 characters."
  else if (Buffer.byteLength(password, "utf8") > 72) fieldErrors.password = "Password must be at most 72 bytes."
  if (Object.keys(fieldErrors).length) return { ok: false, message: "Please fix the highlighted fields.", fieldErrors }

  try {
    const user = await prisma.user.create({ data: { email, passwordHash: await hash(password, 12) } })
    await createSession(user.id)
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { ok: false, message: "An account with this email already exists.", fieldErrors: { email: "Email already registered." } }
    }
    throw error
  }
  redirect("/app")
}

export async function logoutAction() {
  await deleteSession()
  redirect("/login")
}
