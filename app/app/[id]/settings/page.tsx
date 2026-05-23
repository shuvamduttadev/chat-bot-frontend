"use client"

import { useEffect, useState, useTransition } from "react"
import { getChatbotAction, updateChatbotAction, deleteChatbotAction } from "@/actions/chatbot.actions"
import { useParams, useRouter } from "next/navigation"
import type { ChatbotResponse } from "@/types/chatbot.types"
import { Save, Trash2, Bot, AlertTriangle, Shield, X } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
  const [notFound, setNotFound] = useState(false)

  const [name, setName] = useState("")
  const [status, setStatus] = useState("active")
  const [responseSource, setResponseSource] = useState("own_content")

  // Silent state variables loaded from backend to prevent accidental override on PUT
  const [modelProvider, setModelProvider] = useState("")
  const [modelName, setModelName] = useState("")
  const [modelRegion, setModelRegion] = useState("")
  const [authApiUrl, setAuthApiUrl] = useState("")
  const [dynamicUserFields, setDynamicUserFields] = useState("")

  // Exposed spec fields
  const [originsList, setOriginsList] = useState<string[]>([])
  const [originInput, setOriginInput] = useState("")
  const [authModel, setAuthModel] = useState("none")

  useEffect(() => {
    async function load() {
      setIsLoading(true)
      setNotFound(false)
      const res = await getChatbotAction(id)
      if (res.success && res.data) {
        setApp(res.data)
        setName(res.data.name ?? "")
        setStatus(res.data.status ?? "active")
        setResponseSource(res.data.response_source ?? "own_content")
        setModelProvider(res.data.model_provider ?? "")
        setModelName(res.data.model_name ?? "")
        setModelRegion(res.data.model_region ?? "")
        setAuthApiUrl(res.data.auth_api_url ?? "")
        setAuthModel(res.data.auth_model ?? "none")
        setDynamicUserFields(
          res.data.dynamic_user_fields
            ? JSON.stringify(res.data.dynamic_user_fields, null, 2)
            : ""
        )

        // Load CORS origins list
        const rawOrigins = res.data.allowed_origins ?? ""
        if (rawOrigins.trim() === "" || rawOrigins === "*") {
          setOriginsList(["*"])
        } else {
          setOriginsList(rawOrigins.split(",").map((o) => o.trim()).filter(Boolean))
        }
      } else {
        if (!res.success && res.error?.code === "UNAUTHORIZED") {
          toast.error("Session expired. Redirecting to login...")
          router.push("/login")
          return
        }
        setApp(null)
        setNotFound(true)
      }
      setIsLoading(false)
    }
    load()
  }, [id, router])

  function addOrigin() {
    const val = originInput.trim()
    if (!val) return

    // Prevent duplicates
    if (originsList.includes(val)) {
      setOriginInput("")
      return
    }

    // If adding a specific domain and list currently has only "*", remove "*"
    let newList = [...originsList]
    if (val !== "*" && newList.length === 1 && newList[0] === "*") {
      newList = []
    }

    // If adding "*" and there are other specific domains, replace all with "*"
    if (val === "*") {
      newList = ["*"]
    } else {
      newList.push(val)
    }

    setOriginsList(newList)
    setOriginInput("")
  }

  function removeOrigin(indexToRemove: number) {
    const newList = originsList.filter((_, idx) => idx !== indexToRemove)
    // If list becomes empty, default back to "*" (allow all)
    if (newList.length === 0) {
      setOriginsList(["*"])
    } else {
      setOriginsList(newList)
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === "," || e.key === "Tab") {
      e.preventDefault()
      addOrigin()
    }
  }

  function handleSave() {
    let parsedDynamicFields: Record<string, unknown> | null = null
    if (dynamicUserFields.trim()) {
      try {
        parsedDynamicFields = JSON.parse(dynamicUserFields) as Record<string, unknown>
      } catch {
        // Keep existing parsed JSON or null if hidden
      }
    }

    startTransition(async () => {
      const originsString = originsList.join(",")
      const res = await updateChatbotAction(id, {
        name,
        status,
        model_provider: modelProvider || null,
        model_name: modelName || null,
        model_region: modelRegion || null,
        auth_model: authModel,
        auth_api_url: authApiUrl || null,
        allowed_origins: originsString || "*",
        response_source: responseSource,
        dynamic_user_fields: parsedDynamicFields,
      })
      if (res.success) {
        setSaved(true)
        toast.success("Settings updated successfully")
        setTimeout(() => setSaved(false), 2500)
      } else {
        if (res.error?.code === "UNAUTHORIZED") {
          toast.error("Session expired. Redirecting to login...")
          router.push("/login")
          return
        }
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
      if (res.error?.code === "UNAUTHORIZED") {
        toast.error("Session expired. Redirecting to login...")
        router.push("/login")
        return
      }
      toast.error(res.error?.message || "Failed to delete chatbot")
      setIsDeleting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center p-12">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          {/* <p className="text-sm text-muted-foreground">Loading settings…</p> */}
        </div>
      </div>
    )
  }

  if (notFound || !app) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 dark:bg-red-900/20">
            <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Chatbot not found</h2>
            <p className="text-muted-foreground">{`The chatbot you are looking for does not exist or you don't have access.`}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 p-6 lg:p-8 max-w-3xl space-y-6">

      {/* Page title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">General</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Basic chatbot identity, status, and security settings.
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
              {/* <CardDescription>Name and status of your chatbot.</CardDescription> */}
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

          {/* <div className="grid gap-2">
            <Label htmlFor="gen-response-source">Response Source</Label>
            <Select value={responseSource} onValueChange={setResponseSource}>
              <SelectTrigger id="gen-response-source">
                <SelectValue placeholder="Select response source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="own_content">Knowledge Base Only</SelectItem>
                <SelectItem value="llm_general">LLM General Knowledge Only</SelectItem>
                <SelectItem value="hybrid">Hybrid (Both)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Configure where the chatbot retrieves information to answer user queries.
            </p>
          </div> */}
        </CardContent>
      </Card>

      {/* Security & Integrations */}
      <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-900/20 p-2.5 shrink-0">
              <Shield className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <CardTitle className="text-base">Security & Integrations</CardTitle>
              {/* <CardDescription>
                Configure CORS origins and security settings.
              </CardDescription> */}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          {/* Tag-based CORS Allowed Origins input */}
          <div className="grid gap-2">
            <Label htmlFor="gen-origins">Allowed Origins (CORS)</Label>
            <div className="flex flex-wrap gap-2 p-2 bg-background border border-input rounded-md min-h-[42px] focus-within:ring-2 focus-within:ring-blue-600/30 focus-within:border-blue-600">
              {originsList.map((tag, idx) => (
                <span
                  key={idx}
                  className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md font-medium select-none ${
                    tag === "*"
                      ? "bg-amber-50 text-amber-800 dark:bg-amber-950/30 dark:text-amber-400 border border-amber-200/50"
                      : "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400 border border-blue-100/50 dark:border-blue-900/30"
                  }`}
                >
                  {tag === "*" ? "Allow all domains (*)" : tag}
                  <button
                    type="button"
                    onClick={() => removeOrigin(idx)}
                    className="hover:bg-black/10 dark:hover:bg-white/10 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3 shrink-0" />
                  </button>
                </span>
              ))}
              <input
                id="gen-origins"
                type="text"
                value={originInput}
                onChange={(e) => setOriginInput(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={addOrigin}
                placeholder={originsList.includes("*") ? "Add a domain (e.g. https://mywebsite.com)" : "Add more domains..."}
                className="flex-1 bg-transparent border-0 outline-none text-sm placeholder:text-muted-foreground min-w-[150px] h-7 focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Press <kbd className="px-1.5 py-0.5 bg-muted rounded border text-[10px]">Enter</kbd> or <kbd className="px-1.5 py-0.5 bg-muted rounded border text-[10px]">Comma</kbd> after typing a domain. Default is <code className="text-amber-600 dark:text-amber-400 font-mono font-medium">*</code> which allows all origins.
            </p>
          </div>

          {/* <div className="grid gap-2 max-w-xs">
            <Label htmlFor="gen-auth-model">Authentication Model</Label>
            <Select value={authModel} onValueChange={setAuthModel}>
              <SelectTrigger id="gen-auth-model">
                <SelectValue placeholder="Select auth model" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                <SelectItem value="opt">Opt</SelectItem>
              </SelectContent>
            </Select>
          </div> */}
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
