"use client"

import { useEffect, useState, useTransition } from "react"
import { getChatbotAction, updateChatbotAction, deleteChatbotAction } from "@/actions/chatbot.actions"
import { useParams, useRouter } from "next/navigation"
import type { ChatbotResponse } from "@/types/chatbot.types"
import { Save, Trash2, Bot, Cpu, AlertTriangle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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
import { toast } from "@/components/ui/sonner"

/* ------------------------------------------------------------------ */
/* Option data                                                           */
/* ------------------------------------------------------------------ */

const MODEL_PROVIDERS = [
  { value: "openai", label: "OpenAI" },
  { value: "anthropic", label: "Anthropic" },
  { value: "google", label: "Google" },
  { value: "mistral", label: "Mistral" },
  { value: "cohere", label: "Cohere" },
]

const MODEL_NAMES: Record<string, { value: string; label: string }[]> = {
  openai: [
    { value: "gpt-4o", label: "GPT-4o" },
    { value: "gpt-4o-mini", label: "GPT-4o Mini" },
    { value: "gpt-4-turbo", label: "GPT-4 Turbo" },
    { value: "gpt-3.5-turbo", label: "GPT-3.5 Turbo" },
  ],
  anthropic: [
    { value: "claude-3-5-sonnet", label: "Claude 3.5 Sonnet" },
    { value: "claude-3-opus", label: "Claude 3 Opus" },
    { value: "claude-3-haiku", label: "Claude 3 Haiku" },
  ],
  google: [
    { value: "gemini-1.5-pro", label: "Gemini 1.5 Pro" },
    { value: "gemini-1.5-flash", label: "Gemini 1.5 Flash" },
  ],
  mistral: [
    { value: "mistral-large", label: "Mistral Large" },
    { value: "mistral-small", label: "Mistral Small" },
  ],
  cohere: [
    { value: "command-r-plus", label: "Command R+" },
    { value: "command-r", label: "Command R" },
  ],
}

const STATUS_OPTIONS = [
  { value: "active", label: "Active" },
  { value: "disabled", label: "Disabled" },
  { value: "archived", label: "Archived" },
]

/* ------------------------------------------------------------------ */
/* Page                                                                  */
/* ------------------------------------------------------------------ */

export default function GeneralSettingsPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const [app, setApp] = useState<ChatbotResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isPending, startTransition] = useTransition()
  const [isDeleting, setIsDeleting] = useState(false)
  const [saved, setSaved] = useState(false)

  const [name, setName] = useState("")
  const [status, setStatus] = useState("active")
  const [modelProvider, setModelProvider] = useState("")
  const [modelName, setModelName] = useState("")

  useEffect(() => {
    async function load() {
      setIsLoading(true)
      const res = await getChatbotAction(id)
      if (res.success && res.data) {
        setApp(res.data)
        setName(res.data.name ?? "")
        setStatus(res.data.status ?? "active")
        setModelProvider(res.data.model_provider ?? "")
        setModelName(res.data.model_name ?? "")
      }
      setIsLoading(false)
    }
    load()
  }, [id])

  function handleSave() {
    startTransition(async () => {
      const res = await updateChatbotAction(id, {
        name,
        status,
        model_provider: modelProvider || null,
        model_name: modelName || null,
      })
      if (res.success) {
        setSaved(true)
        toast.success("Settings updated successfully")
        setTimeout(() => setSaved(false), 2500)
      } else {
        toast.error(res.error?.message || "Failed to update settings")
      }
    })
  }

  async function handleDelete() {
    setIsDeleting(true)
    const res = await deleteChatbotAction(id)
    if (res.success) {
      toast.success("Chatbot deleted successfully")
      router.push("/app")
    } else {
      toast.error(res.error?.message || "Failed to delete chatbot")
      setIsDeleting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center p-12">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading settings…</p>
        </div>
      </div>
    )
  }

  const availableModels = modelProvider ? (MODEL_NAMES[modelProvider] ?? []) : []

  return (
    <div className="flex-1 p-6 lg:p-8 max-w-3xl space-y-6">

      {/* Page title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">General</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Basic chatbot identity, status, and model configuration.
        </p>
      </div>

      {/* Chatbot Info */}
      <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 dark:bg-blue-900/20 p-2.5 shrink-0">
              <Bot className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <CardTitle className="text-base">Chatbot Info</CardTitle>
              <CardDescription>Name and status of your chatbot.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-2">
            <Label htmlFor="gen-name">Chatbot Name</Label>
            <Input
              id="gen-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="My Support Bot"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="gen-status">Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger id="gen-status">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {STATUS_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {app?.api_key && (
            <div className="grid gap-2">
              <Label>API Key</Label>
              <div className="flex items-center gap-2">
                <Input
                  readOnly
                  value={app.api_key}
                  className="font-mono text-xs bg-muted/50"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigator.clipboard.writeText(app.api_key)}
                  className="shrink-0"
                >
                  Copy
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Use this key to authenticate API requests.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Model Configuration */}
      <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-50 dark:bg-violet-900/20 p-2.5 shrink-0">
              <Cpu className="h-5 w-5 text-violet-600 dark:text-violet-400" />
            </div>
            <div>
              <CardTitle className="text-base">AI Model</CardTitle>
              <CardDescription>
                Select the LLM provider and model that powers your chatbot.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="gen-provider">Provider</Label>
              <Select
                value={modelProvider}
                onValueChange={(v) => {
                  setModelProvider(v)
                  setModelName("")
                }}
              >
                <SelectTrigger id="gen-provider">
                  <SelectValue placeholder="Select provider" />
                </SelectTrigger>
                <SelectContent>
                  {MODEL_PROVIDERS.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="gen-model">Model</Label>
              {availableModels.length > 0 ? (
                <Select value={modelName} onValueChange={setModelName}>
                  <SelectTrigger id="gen-model">
                    <SelectValue placeholder="Select model" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableModels.map((m) => (
                      <SelectItem key={m.value} value={m.value}>
                        {m.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  id="gen-model"
                  value={modelName}
                  onChange={(e) => setModelName(e.target.value)}
                  placeholder="e.g. gpt-4o"
                  disabled={!modelProvider}
                />
              )}
            </div>
          </div>

          {modelProvider && modelName && (
            <Badge
              variant="secondary"
              className="bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400 gap-1.5 text-xs py-1 px-3"
            >
              <Cpu className="h-3 w-3" />
              {MODEL_PROVIDERS.find((p) => p.value === modelProvider)?.label} · {modelName}
            </Badge>
          )}
        </CardContent>
      </Card>

      {/* Save */}
      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          disabled={isPending}
          className="bg-blue-600 hover:bg-blue-700 gap-2 min-w-[130px]"
        >
          {isPending ? (
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {saved ? "Saved!" : "Save Changes"}
        </Button>
      </div>

      {/* Danger Zone */}
      <Card className="border-red-200/70 bg-red-50/20 dark:bg-red-900/5 dark:border-red-900/20 shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-red-100 dark:bg-red-900/20 p-2.5 shrink-0">
              <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <CardTitle className="text-base text-red-600 dark:text-red-400">
                Danger Zone
              </CardTitle>
              <CardDescription>
                Permanently delete this chatbot and all its data. This cannot be undone.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="gap-2" disabled={isDeleting}>
                {isDeleting ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
                Delete Chatbot
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the{" "}
                  <span className="font-semibold text-foreground">{name || "this chatbot"}</span> and
                  all associated data, including the <span className="text-red-600 font-medium">knowledge base data</span> which will be deleted permanently.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Delete Permanently
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  )
}
