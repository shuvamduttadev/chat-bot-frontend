import { createHash } from "node:crypto"
import { cookies } from "next/headers"
import { prisma } from "@/lib/prisma"
import { createSessionToken, SESSION_COOKIE, verifySessionToken } from "@/lib/session-token"

export { SESSION_COOKIE }
const SESSION_DAYS = 30

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex")
}

export async function createSession(userId: string) {
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000)
  const token = await createSessionToken(userId, expiresAt)
  await prisma.session.create({ data: { tokenHash: hashToken(token), userId, expiresAt } })
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  })
}

export async function getSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value
  if (!token) return null
  const payload = await verifySessionToken(token)
  if (!payload?.sub) return null
  return prisma.session.findFirst({
    where: { tokenHash: hashToken(token), userId: payload.sub, expiresAt: { gt: new Date() } },
    include: { user: true },
  })
}

export async function deleteSession() {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  if (token) await prisma.session.deleteMany({ where: { tokenHash: hashToken(token) } })
  cookieStore.delete(SESSION_COOKIE)
}
