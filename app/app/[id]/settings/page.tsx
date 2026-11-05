import { notFound, redirect } from "next/navigation"
import { getSession } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { ChatbotSettingsForm } from "@/components/settings/chatbot-settings-form"

export default async function ChatbotSettingsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const session = await getSession()
  if (!session) redirect("/login")
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    notFound()
  }

  const chatbot = await prisma.chatbot.findFirst({
    where: { id, userId: session.userId },
  })
  if (!chatbot) notFound()

  return <ChatbotSettingsForm chatbot={chatbot} />
}
