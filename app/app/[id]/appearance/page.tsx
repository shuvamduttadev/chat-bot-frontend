"use client"

import { useEffect, useState, useTransition } from "react"
import { useParams, useRouter } from "next/navigation"
import { toast } from "sonner"
import {
  getChatbotAppearanceAction,
  updateChatbotAppearanceAction,
} from "@/actions/chatbot.actions"
import type { ChatbotUISettings } from "@/types/chatbot.types"
import { Save, Palette, Layout, MessageSquare, Sparkles, Eye, ToggleLeft, Timer, AlertTriangle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

/* ------------------------------------------------------------------ */
/* Sub-components                                                         */
/* ------------------------------------------------------------------ */

function ColorInput({
  id,
  label,
  description,
  value,
  onChange,
}: {
  id: string
  label: string
  description?: string
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {description && (
        <p className="text-xs text-muted-foreground">{description}</p>
      )}
      <div className="flex items-center gap-3">
        <input
          type="color"
          id={id}
          value={value || "#3b82f6"}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 w-12 cursor-pointer rounded-md border border-input p-0.5 bg-transparent shrink-0"
        />
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#3b82f6"
          className="font-mono w-36"
        />
        {value && (
          <div
            className="h-6 w-6 rounded-full border border-border/50 shadow-sm shrink-0"
            style={{ backgroundColor: value }}
          />
        )}
      </div>
    </div>
  )
}

function ToggleRow({
  id,
  label,
  description,
  checked,
  onCheckedChange,
}: {
  id: string
  label: string
  description?: string
  checked: boolean
  onCheckedChange: (v: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between gap-6 py-3 border-b border-border/30 last:border-0">
      <div>
        <Label htmlFor={id} className="cursor-pointer font-medium text-sm">
          {label}
        </Label>
        {description && (
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        )}
      </div>
      <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Default state                                                          */
/* ------------------------------------------------------------------ */

// const defaultUI: ChatbotUISettings = {
//   primary_color: "#3b82f6",
//   text_color: "#111827",
//   brand_welcome_message: "Hello! How can I help you today?",
//   brand_logo_url: "",
//   chat_button_icon_url: "",
//   agent_avatar_url: "",
//   hide_tooltip: false,
//   tooltip_text: "",
//   font_size: null,
//   font_family: "",
//   chat_height: null,
//   chat_width: null,
//   chat_icon_size: null,
//   allow_file_upload: false,
//   allow_voice_to_text: false,
//   input_placeholder: "",
//   default_tab: "home",
//   show_window_expand_collapse: true,
//   show_feedback_button: false,
//   show_copy_button: true,
//   show_chat_menu: true,
//   allow_chat_conversation_share: false,
//   allow_chat_conversation_clear: true,
//   allow_chat_conversation_delete: true,
//   show_typing_indicator: true,
//   agent_default_message: "",
//   auto_open_mode: "disabled",
//   auto_open_delay_seconds: null,
//   rtl_mode: false,
//   remove_branding: false,
// }

/* ------------------------------------------------------------------ */
/* Page                                                                   */
/* ------------------------------------------------------------------ */

export default function AppearanceSettingsPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const [isPending, startTransition] = useTransition()
  const [isLoading, setIsLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [saved, setSaved] = useState(false)
  const [ui, setUI] = useState<ChatbotUISettings | null>(null)

  useEffect(() => {
    async function load() {
      setIsLoading(true)
      setNotFound(false)
      const res = await getChatbotAppearanceAction(id)
      if (res.success && res.data) {
        setUI(res.data)
      } else {
        if (!res.success && res.error?.code === "UNAUTHORIZED") {
          toast.error("Session expired. Redirecting to login...")
          router.push("/login")
          return
        }
        setUI(null)
        setNotFound(true)
      }
      setIsLoading(false)
    }
    load()
  }, [id, router])

  const set = <K extends keyof ChatbotUISettings>(key: K, val: ChatbotUISettings[K]) =>
    setUI((prev) => (prev ? { ...prev, [key]: val } : null))

  function handleSave() {
    if (!ui) return
    startTransition(async () => {
      const { id: uiId, chatbot_id, ...payload } = ui
      const res = await updateChatbotAppearanceAction(id, payload)
      if (res.success) {
        setSaved(true)
        toast.success("Appearance settings updated successfully")
        setTimeout(() => setSaved(false), 2500)
      } else {
        if (res.error?.code === "UNAUTHORIZED") {
          toast.error("Session expired. Redirecting to login...")
          router.push("/login")
          return
        }
        toast.error(res.error?.message || "Failed to save appearance settings")
      }
    })
  }

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center p-12">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading appearance…</p>
        </div>
      </div>
    )
  }

  if (notFound || !ui) {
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
        <h1 className="text-2xl font-bold tracking-tight">Appearance</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Customize how your chatbot looks and behaves for users.
        </p>
      </div>

      {/* COLORS */}
      <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-pink-50 dark:bg-pink-900/20 p-2.5 shrink-0">
              <Palette className="h-5 w-5 text-pink-600 dark:text-pink-400" />
            </div>
            <div>
              <CardTitle className="text-base">Colors</CardTitle>
              {/* <CardDescription>
                Set primary and text colors. All other shades are derived automatically.
              </CardDescription> */}
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-6 sm:grid-cols-2">
          <ColorInput
            id="primary-color"
            label="Primary Color"
            description="Buttons, highlights and accents."
            value={ui.primary_color ?? ""}
            onChange={(v) => set("primary_color", v)}
          />
          <ColorInput
            id="text-color"
            label="Text Color"
            description="Main text inside the chat window."
            value={ui.text_color ?? ""}
            onChange={(v) => set("text_color", v)}
          />
        </CardContent>
      </Card>

      {/* BRANDING */}
      <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-amber-50 dark:bg-amber-900/20 p-2.5 shrink-0">
              <Sparkles className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <CardTitle className="text-base">Branding</CardTitle>
              {/* <CardDescription>Logos, welcome message, and branding controls.</CardDescription> */}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-2">
            <Label htmlFor="welcome-msg">Welcome Message</Label>
            <Input
              id="welcome-msg"
              value={ui.brand_welcome_message ?? ""}
              onChange={(e) => set("brand_welcome_message", e.target.value)}
              placeholder="Hello! How can I help you today?"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="logo-url">Brand Logo URL</Label>
            <Input
              id="logo-url"
              value={ui.brand_logo ?? ""}
              onChange={(e) => set("brand_logo", e.target.value)}
              placeholder="https://example.com/logo.png"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            {/* <div className="grid gap-2">
              <Label htmlFor="chat-btn-icon">Chat Button Icon URL</Label>
              <Input
                id="chat-btn-icon"
                value={ui.chat_button_icon_url ?? ""}
                onChange={(e) => set("chat_button_icon_url", e.target.value)}
                placeholder="https://example.com/icon.svg"
              />
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <Label htmlFor="agent-avatar">Agent Avatar URL</Label>
              <Input
                id="agent-avatar"
                value={ui.agent_avatar_url ?? ""}
                onChange={(e) => set("agent_avatar_url", e.target.value)}
                placeholder="https://example.com/avatar.png"
              />
            </div> */}
          </div>

          {/* <ToggleRow
            id="remove-branding"
            label="Remove Branding"
            description="Hide the 'Powered by' footer in the chat widget."
            checked={ui.remove_branding}
            onCheckedChange={(v) => set("remove_branding", v)}
          /> */}
        </CardContent>
      </Card>

      {/* LAYOUT & TYPOGRAPHY */}
      {/* <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-teal-50 dark:bg-teal-900/20 p-2.5 shrink-0">
              <Layout className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            </div>
            <div>
              <CardTitle className="text-base">Layout & Typography</CardTitle>
              <CardDescription>Dimensions and font settings of the chat widget.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-3">
            <div className="grid gap-2">
              <Label htmlFor="chat-height">Chat Height (px)</Label>
              <Input
                id="chat-height"
                type="number"
                value={ui.chat_height ?? ""}
                onChange={(e) => set("chat_height", e.target.value ? Number(e.target.value) : null)}
                placeholder="600"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="chat-width">Chat Width (px)</Label>
              <Input
                id="chat-width"
                type="number"
                value={ui.chat_width ?? ""}
                onChange={(e) => set("chat_width", e.target.value ? Number(e.target.value) : null)}
                placeholder="380"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="icon-size">Icon Size (px)</Label>
              <Input
                id="icon-size"
                type="number"
                value={ui.chat_icon_size ?? ""}
                onChange={(e) => set("chat_icon_size", e.target.value ? Number(e.target.value) : null)}
                placeholder="56"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="font-size">Font Size (px)</Label>
              <Input
                id="font-size"
                type="number"
                value={ui.font_size ?? ""}
                onChange={(e) => set("font_size", e.target.value ? Number(e.target.value) : null)}
                placeholder="14"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="font-family">Font Family</Label>
              <Input
                id="font-family"
                value={ui.font_family ?? ""}
                onChange={(e) => set("font_family", e.target.value)}
                placeholder="Inter, sans-serif"
              />
            </div>
          </div>
        </CardContent>
      </Card> */}

      {/* CHAT WINDOW */}
      {/* <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 dark:bg-blue-900/20 p-2.5 shrink-0">
              <Eye className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <CardTitle className="text-base">Chat Window</CardTitle>
              <CardDescription>Controls for the chat window and its features.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2 max-w-xs">
            <Label htmlFor="default-tab">Default Tab</Label>
            <Select
              value={ui.default_tab ?? "home"}
              onValueChange={(v) => set("default_tab", v)}
            >
              <SelectTrigger id="default-tab">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="home">Home</SelectItem>
                <SelectItem value="chat">Chat</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="mt-2">
            <ToggleRow id="show-expand" label="Show Expand / Collapse Button" checked={ui.show_window_expand_collapse} onCheckedChange={(v) => set("show_window_expand_collapse", v)} />
            <ToggleRow id="show-feedback" label="Show Feedback Button" checked={ui.show_feedback_button} onCheckedChange={(v) => set("show_feedback_button", v)} />
            <ToggleRow id="show-copy" label="Show Copy Button" checked={ui.show_copy_button} onCheckedChange={(v) => set("show_copy_button", v)} />
            <ToggleRow id="show-menu" label="Show Chat Menu" checked={ui.show_chat_menu} onCheckedChange={(v) => set("show_chat_menu", v)} />
            <ToggleRow id="show-typing" label="Show Typing Indicator" checked={ui.show_typing_indicator} onCheckedChange={(v) => set("show_typing_indicator", v)} />
            <ToggleRow id="hide-tooltip" label="Hide Launcher Tooltip" checked={ui.hide_tooltip} onCheckedChange={(v) => set("hide_tooltip", v)} />
          </div>

          {!ui.hide_tooltip && (
            <div className="grid gap-2 max-w-sm">
              <Label htmlFor="tooltip-text">Tooltip Text</Label>
              <Input
                id="tooltip-text"
                value={ui.tooltip_text ?? ""}
                onChange={(e) => set("tooltip_text", e.target.value)}
                placeholder="Chat with us!"
              />
            </div>
          )}
        </CardContent>
      </Card> */}

      {/* INPUT & FEATURES */}
      <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 dark:bg-indigo-900/20 p-2.5 shrink-0">
              <MessageSquare className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <CardTitle className="text-base">Input & Features</CardTitle>
              {/* <CardDescription>Control what users can do inside the chat input.</CardDescription> */}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="input-placeholder">Input Placeholder</Label>
              <Input
                id="input-placeholder"
                value={ui.input_placeholder ?? ""}
                onChange={(e) => set("input_placeholder", e.target.value)}
                placeholder="Type your message…"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="agent-default-msg">Agent Default Message</Label>
              <Input
                id="agent-default-msg"
                value={ui.agent_default_message ?? ""}
                onChange={(e) => set("agent_default_message", e.target.value)}
                placeholder="Hi there! Ask me anything."
              />
            </div>
          </div>

          {/* <div>
            <ToggleRow id="allow-file" label="Allow File Upload" description="Let users attach files in chat." checked={ui.allow_file_upload} onCheckedChange={(v) => set("allow_file_upload", v)} />
            <ToggleRow id="allow-voice" label="Allow Voice to Text" description="Enable microphone input for voice messages." checked={ui.allow_voice_to_text} onCheckedChange={(v) => set("allow_voice_to_text", v)} />
          </div> */}
        </CardContent>
      </Card>

      {/* CONVERSATION */}
      {/* <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-900/20 p-2.5 shrink-0">
              <ToggleLeft className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <CardTitle className="text-base">Conversation Controls</CardTitle>
              <CardDescription>Manage what users can do with their conversations.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ToggleRow id="conv-share" label="Allow Conversation Share" checked={ui.allow_chat_conversation_share} onCheckedChange={(v) => set("allow_chat_conversation_share", v)} />
          <ToggleRow id="conv-clear" label="Allow Conversation Clear" checked={ui.allow_chat_conversation_clear} onCheckedChange={(v) => set("allow_chat_conversation_clear", v)} />
          <ToggleRow id="conv-delete" label="Allow Conversation Delete" checked={ui.allow_chat_conversation_delete} onCheckedChange={(v) => set("allow_chat_conversation_delete", v)} />
        </CardContent>
      </Card> */}

      {/* AUTO OPEN */}
      {/* <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-orange-50 dark:bg-orange-900/20 p-2.5 shrink-0">
              <Timer className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <CardTitle className="text-base">Auto Open</CardTitle>
              <CardDescription>Configure automatic chat widget opening behavior.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="auto-open">Auto Open Mode</Label>
              <Select
                value={ui.auto_open_mode}
                onValueChange={(v) => set("auto_open_mode", v)}
              >
                <SelectTrigger id="auto-open">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="disabled">Disabled</SelectItem>
                  <SelectItem value="instant">Instant</SelectItem>
                  <SelectItem value="delayed">Delayed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {ui.auto_open_mode === "delayed" && (
              <div className="grid gap-2">
                <Label htmlFor="auto-open-delay">Delay (seconds)</Label>
                <Input
                  id="auto-open-delay"
                  type="number"
                  min={1}
                  value={ui.auto_open_delay_seconds ?? ""}
                  onChange={(e) =>
                    set("auto_open_delay_seconds", e.target.value ? Number(e.target.value) : null)
                  }
                  placeholder="5"
                />
              </div>
            )}
          </div>

          <ToggleRow
            id="rtl-mode"
            label="RTL Mode"
            description="Enable right-to-left layout for Arabic, Hebrew, etc."
            checked={ui.rtl_mode}
            onCheckedChange={(v) => set("rtl_mode", v)}
          />
        </CardContent>
      </Card> */}

      {/* Save */}
      <div className="flex justify-end pb-8">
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
    </div>
  )
}
