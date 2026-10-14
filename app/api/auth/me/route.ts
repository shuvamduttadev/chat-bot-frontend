import { getSession } from "@/lib/auth"

export async function GET() {
  const session = await getSession()
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 })
  return Response.json({ name: session.user.email.split("@")[0], email: session.user.email }, { headers: { "Cache-Control": "no-store" } })
}
