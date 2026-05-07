import { NextResponse } from "next/server"

const ACCESS_TOKEN_COOKIE = "access_token"

export async function POST() {
  const response = NextResponse.json({ ok: true })
  response.cookies.delete(ACCESS_TOKEN_COOKIE)
  return response
}

