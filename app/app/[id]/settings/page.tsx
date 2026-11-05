"use client"

import { useEffect, useState, useTransition } from "react"
import { useParams, useRouter } from "next/navigation"
import { AlertTriangle, Bot, LoaderCircle, Save, Trash2 } from "lucide-react"
import {
  deleteUserChatbotAction,
  getUserChatbotAction,
  updateUserChatbotAction,
} from "@/actions/chatbot.actions"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/sonner"
import type { UserChatbot } from "@/types/chatbot.types"

export default function GeneralSettingsPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [chatbot, setChatbot] = useState<UserChatbot | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isPending, startTransition] = useTransition()
  const [isDeleting, setIsDeleting] = useState(false)
  const [name, setName] = useState("")
  const [agentName, setAgentName] = useState("")
  const [avatarUrl, setAvatarUrl] = useState("")
  const [welcomeMessage, setWelcomeMessage] = useState("")
  const [allowedDomains, setAllowedDomains] = useState("")
  const [status, setStatus] = useState("active")

  useEffect(() => {
    async function loadChatbot() {
      const response = await getUserChatbotAction(id)
      if (response.success) {
        const data = response.data
        setChatbot(data)
        setName(data.name)
        setAgentName(data.agentName)
        setAvatarUrl(data.avatarUrl ?? "")
        setWelcomeMessage(data.welcomeMessage ?? "")
        setAllowedDomains(data.allowedDomains.join("\n"))
        setStatus(data.status)
      } else if (response.error.code === "UNAUTHORIZED") {
        router.replace("/login")
      } else {
        setChatbot(null)
      }
      setIsLoading(false)
    }

    void loadChatbot()
  }, [id, router])

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    startTransition(async () => {
      const response = await updateUserChatbotAction(id, {
        name,
        agentName,
        avatarUrl: avatarUrl || null,
        welcomeMessage: welcomeMessage || null,
        allowedDomains: allowedDomains.split(/[\n,]/),
        status,
      })
      if (response.success) {
        setChatbot(response.data)
        toast.success("Chatbot settings saved.")
      } else if (response.error.code === "UNAUTHORIZED") {
        router.replace("/login")
      } else {
        toast.error(response.error.message)
      }
    })
  }

  async function handleDelete() {
    setIsDeleting(true)
    const response = await deleteUserChatbotAction(id)
    if (response.success) {
      toast.success("Chatbot deleted.")
      router.replace("/app")
    } else if (response.error.code === "UNAUTHORIZED") {
      router.replace("/login")
    } else {
      toast.error(response.error.message)
      setIsDeleting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center p-12">
        <LoaderCircle className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    )
  }

  if (!chatbot) {
    return (
      <div className="flex flex-1 items-center justify-center p-8">
        <Alert variant="destructive" className="max-w-lg">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Chatbot not found</AlertTitle>
          <AlertDescription>
            This chatbot may have been deleted or you may not have access to it.
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 p-6 lg:p-8">
      <div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-2.5 dark:bg-blue-900/20">
            <Bot className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Chatbot settings</h1>
            <p className="text-sm text-muted-foreground">Edit the default details for {chatbot.name}.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card className="border-border/50 bg-card/40">
          <CardHeader>
            <CardTitle>Chatbot identity</CardTitle>
            <CardDescription>Choose how your chatbot appears in the dashboard and chat widget.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="chatbot-name">Chatbot name</Label>
              <Input
                id="chatbot-name"
                required
                maxLength={100}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Customer Support"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="agent-name">Widget agent name</Label>
              <Input
                id="agent-name"
                required
                maxLength={100}
                value={agentName}
                onChange={(event) => setAgentName(event.target.value)}
                placeholder="AI Assistant"
              />
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <Label htmlFor="avatar-url">Avatar image URL</Label>
              <Input
                id="avatar-url"
                type="url"
                value={avatarUrl}
                onChange={(event) => setAvatarUrl(event.target.value)}
                placeholder="https://example.com/avatar.png"
              />
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <Label htmlFor="welcome-message">Welcome message</Label>
              <Textarea
                id="welcome-message"
                value={welcomeMessage}
                onChange={(event) => setWelcomeMessage(event.target.value)}
                placeholder="Hi! How can I help you today?"
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/40">
          <CardHeader>
            <CardTitle>Availability and access</CardTitle>
            <CardDescription>Pause the chatbot or limit which domains can load its widget.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="chatbot-status">Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger id="chatbot-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <Label htmlFor="allowed-domains">Allowed domains</Label>
              <Textarea
                id="allowed-domains"
                value={allowedDomains}
                onChange={(event) => setAllowedDomains(event.target.value)}
                placeholder={"example.com\nsupport.example.com"}
                rows={4}
              />
              <p className="text-xs text-muted-foreground">
                Enter one domain per line, or separate domains with commas. Leave blank to allow any domain.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" disabled={isPending} className="gap-2 bg-blue-600 hover:bg-blue-700">
            {isPending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save changes
          </Button>
        </div>
      </form>

      <Card className="border-red-200/70 bg-red-50/20 dark:border-red-900/20 dark:bg-red-900/5">
        <CardHeader>
          <CardTitle className="text-red-600 dark:text-red-400">Delete chatbot</CardTitle>
          <CardDescription>
            Permanently delete this chatbot. This action cannot be undone.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="gap-2" disabled={isDeleting}>
                <Trash2 className="h-4 w-4" />
                Delete chatbot
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete {chatbot.name}?</AlertDialogTitle>
                <AlertDialogDescription>
                  This permanently removes the chatbot and cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} className="bg-red-600 text-white hover:bg-red-700">
                  Delete permanently
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  )
}
