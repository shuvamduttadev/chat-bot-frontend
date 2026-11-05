import { errors, jwtVerify, SignJWT } from "jose"

export const SESSION_COOKIE = "session_token"
const SESSION_ISSUER = "chat-bot-frontend"
const SESSION_AUDIENCE = "chat-bot-frontend"

function getSessionSecret() {
  const secret = process.env.SESSION_SECRET
  if (!secret || new TextEncoder().encode(secret).byteLength < 32) {
    throw new Error("SESSION_SECRET must contain at least 32 bytes.")
  }
  return new TextEncoder().encode(secret)
}

export async function createSessionToken(userId: string, expiresAt: Date) {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(Math.floor(expiresAt.getTime() / 1000))
    .setIssuer(SESSION_ISSUER)
    .setAudience(SESSION_AUDIENCE)
    .sign(getSessionSecret())
}

export async function verifySessionToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, getSessionSecret(), {
      algorithms: ["HS256"],
      issuer: SESSION_ISSUER,
      audience: SESSION_AUDIENCE,
    })
    return typeof payload.sub === "string" ? payload : null
  } catch (error) {
    if (error instanceof errors.JOSEError) return null
    throw error
  }
}
