// "use client"

// import { useEffect, useState, useTransition } from "react"
// import { useParams, useRouter } from "next/navigation"
// import { toast } from "sonner"
// import { getChatbotAction, updateChatbotBehaviorSettingsAction } from "@/actions/chatbot.actions"
// import type { ChatbotBehaviorSettings } from "@/types/chatbot.types"
// import { Save, Brain, Languages, Sliders, Zap, AlertTriangle } from "lucide-react"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Textarea } from "@/components/ui/textarea"
// import { Switch } from "@/components/ui/switch"
// import { Slider } from "@/components/ui/slider"
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select"

// /* ------------------------------------------------------------------ */
// /* Options                                                               */
// /* ------------------------------------------------------------------ */

// const TONES = ["default", "professional", "friendly", "formal", "casual", "empathetic"]
// const PERSONALITY_TRAITS = ["default", "helpful", "creative", "analytical", "supportive", "direct"]
// const HUMOR_LEVELS = ["default", "none", "subtle", "moderate", "high"]
// const EMOTIONAL_EXPRESSIONS = ["default", "neutral", "warm", "enthusiastic", "calm"]
// const LANGUAGE_PROFICIENCIES = ["default", "basic", "intermediate", "advanced", "expert"]
// const RESPONSE_COMPLEXITIES = ["default", "simple", "standard", "detailed", "technical"]

// const RESPONSE_SOURCES = [
//   { value: "own_content", label: "Own Content (Knowledge Base only)" },
//   { value: "openai", label: "OpenAI (LLM only)" },
//   { value: "hybrid", label: "Hybrid (Knowledge Base + LLM)" },
// ]

// const COMMON_LANGUAGES = [
//   { value: "default", label: "Default" },
//   { value: "en", label: "English" },
//   { value: "ar", label: "Arabic" },
//   { value: "zh", label: "Chinese" },
//   { value: "de", label: "German" },
//   { value: "es", label: "Spanish" },
//   { value: "fr", label: "French" },
//   { value: "hi", label: "Hindi" },
//   { value: "id", label: "Indonesian" },
//   { value: "it", label: "Italian" },
//   { value: "ja", label: "Japanese" },
//   { value: "ko", label: "Korean" },
//   { value: "nl", label: "Dutch" },
//   { value: "pl", label: "Polish" },
//   { value: "pt", label: "Portuguese" },
//   { value: "ru", label: "Russian" },
//   { value: "sv", label: "Swedish" },
//   { value: "tr", label: "Turkish" },
//   { value: "vi", label: "Vietnamese" },
// ]

// /* ------------------------------------------------------------------ */
// /* Helpers                                                               */
// /* ------------------------------------------------------------------ */

// function ShadcnSelect({
//   id,
//   label,
//   value,
//   options,
//   onChange,
// }: {
//   id: string
//   label: string
//   value: string
//   options: Array<string | { value: string; label: string }>
//   onChange: (v: string) => void
// }) {
//   const normalised = options.map((o): { value: string; label: string } =>
//     typeof o === "string"
//       ? { value: o, label: o.charAt(0).toUpperCase() + o.slice(1) }
//       : o
//   )

//   return (
//     <div className="grid gap-2">
//       <Label htmlFor={id}>{label}</Label>
//       <Select value={value} onValueChange={onChange}>
//         <SelectTrigger id={id}>
//           <SelectValue />
//         </SelectTrigger>
//         <SelectContent>
//           {normalised.map((o) => (
//             <SelectItem key={o.value} value={o.value}>
//               {o.label}
//             </SelectItem>
//           ))}
//         </SelectContent>
//       </Select>
//     </div>
//   )
// }

// function SliderField({
//   id,
//   label,
//   description,
//   value,
//   min,
//   max,
//   step,
//   onChange,
// }: {
//   id: string
//   label: string
//   description?: string
//   value: number
//   min: number
//   max: number
//   step: number
//   onChange: (v: number) => void
// }) {
//   return (
//     <div className="grid gap-3">
//       <div className="flex items-center justify-between">
//         <div>
//           <Label htmlFor={id}>{label}</Label>
//           {description && (
//             <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
//           )}
//         </div>
//         <span className="text-sm font-mono font-medium bg-muted px-2.5 py-0.5 rounded-md min-w-[48px] text-center">
//           {value}
//         </span>
//       </div>
//       <Slider
//         id={id}
//         min={min}
//         max={max}
//         step={step}
//         value={[value]}
//         onValueChange={([v]) => onChange(v)}
//         className="w-full"
//       />
//       <div className="flex justify-between text-[10px] text-muted-foreground">
//         <span>{min}</span>
//         <span>{max}</span>
//       </div>
//     </div>
//   )
// }

// function ToggleRow({
//   id,
//   label,
//   description,
//   checked,
//   onCheckedChange,
// }: {
//   id: string
//   label: string
//   description?: string
//   checked: boolean
//   onCheckedChange: (v: boolean) => void
// }) {
//   return (
//     <div className="flex items-center justify-between gap-6 py-3 border-b border-border/30 last:border-0">
//       <div>
//         <Label htmlFor={id} className="cursor-pointer font-medium text-sm">
//           {label}
//         </Label>
//         {description && (
//           <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
//         )}
//       </div>
//       <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
//     </div>
//   )
// }

// /* ------------------------------------------------------------------ */
// /* Defaults                                                              */
// /* ------------------------------------------------------------------ */

// const defaultBehavior: ChatbotBehaviorSettings = {
//   tone: "default",
//   language_proficiency: "default",
//   personality_traits: "default",
//   humor_level: "default",
//   emotional_expression: "default",
//   response_complexity: "default",
//   input_language: "default",
//   output_language: "default",
//   temperature: 0.7,
//   top_p: 1.0,
//   max_tokens: 1000,
//   response_source: "own_content",
//   enable_advanced_reasoning: false,
//   system_role: "",
//   persona_prompt: "",
//   disable_auto_suggest_questions: false,
//   no_answer_message: "",
// }

// /* ------------------------------------------------------------------ */
// /* Page                                                                  */
// /* ------------------------------------------------------------------ */

// export default function PersonaSettingsPage() {
//   const params = useParams()
//   const router = useRouter()
//   const id = params.id as string
//   const [isPending, startTransition] = useTransition()
//   const [isLoading, setIsLoading] = useState(true)
//   const [notFound, setNotFound] = useState(false)
//   const [saved, setSaved] = useState(false)
//   const [beh, setBeh] = useState<ChatbotBehaviorSettings>(defaultBehavior)

//   useEffect(() => {
//     async function load() {
//       setIsLoading(true)
//       setNotFound(false)
//       const res = await getChatbotAction(id)
//       if (res.success && res.data) {
//         if (res.data?.behavior_settings) {
//           setBeh({ ...defaultBehavior, ...res.data.behavior_settings })
//         }
//       } else {
//         if (res.error?.code === "UNAUTHORIZED") {
//           toast.error("Session expired. Redirecting to login...")
//           router.push("/login")
//           return
//         }
//         setNotFound(true)
//       }
//       setIsLoading(false)
//     }
//     load()
//   }, [id, router])

//   const set = <K extends keyof ChatbotBehaviorSettings>(
//     key: K,
//     val: ChatbotBehaviorSettings[K]
//   ) => setBeh((prev) => ({ ...prev, [key]: val }))

//   function handleSave() {
//     startTransition(async () => {
//       const res = await updateChatbotBehaviorSettingsAction(id, beh)
//       if (res.success) {
//         setSaved(true)
//         toast.success("Persona settings updated successfully")
//         setTimeout(() => setSaved(false), 2500)
//       } else {
//         if (res.error?.code === "UNAUTHORIZED") {
//           toast.error("Session expired. Redirecting to login...")
//           router.push("/login")
//           return
//         }
//         toast.error(res.error?.message || "Failed to save persona settings")
//       }
//     })
//   }

//   if (isLoading) {
//     return (
//       <div className="flex flex-1 items-center justify-center p-12">
//         <div className="flex flex-col items-center gap-3">
//           <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
//           {/* <p className="text-sm text-muted-foreground">Loading..</p> */}
//         </div>
//       </div>
//     )
//   }

//   if (notFound) {
//     return (
//       <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
//         <div className="flex flex-col items-center gap-3 text-center">
//           <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 dark:bg-red-900/20">
//             <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
//           </div>
//           <div>
//             <h2 className="text-xl font-semibold">Chatbot not found</h2>
//             <p className="text-muted-foreground">{`The chatbot you are looking for does not exist or you don't have access.`}</p>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="flex-1 p-6 lg:p-8 max-w-3xl space-y-6">

//       {/* Page title */}
//       <div>
//         <h1 className="text-2xl font-bold tracking-tight">Persona</h1>
//         {/* <p className="text-sm text-muted-foreground mt-1">
//           Define how your chatbot thinks, speaks, and responds.
//         </p> */}
//       </div>

//       {/* PERSONALITY */}
//       {/* <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
//         <CardHeader>
//           <div className="flex items-center gap-3">
//             <div className="rounded-xl bg-violet-50 dark:bg-violet-900/20 p-2.5 shrink-0">
//               <Brain className="h-5 w-5 text-violet-600 dark:text-violet-400" />
//             </div>
//             <div>
//               <CardTitle className="text-base">Personality</CardTitle>
//               <CardDescription>Shape how your chatbot communicates with users.</CardDescription>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent className="grid gap-5 sm:grid-cols-2">
//           <ShadcnSelect id="tone" label="Tone" value={beh.tone ?? "default"} options={TONES} onChange={(v) => set("tone", v)} />
//           <ShadcnSelect id="personality" label="Personality Traits" value={beh.personality_traits ?? "default"} options={PERSONALITY_TRAITS} onChange={(v) => set("personality_traits", v)} />
//           <ShadcnSelect id="humor" label="Humor Level" value={beh.humor_level ?? "default"} options={HUMOR_LEVELS} onChange={(v) => set("humor_level", v)} />
//           <ShadcnSelect id="emotion" label="Emotional Expression" value={beh.emotional_expression ?? "default"} options={EMOTIONAL_EXPRESSIONS} onChange={(v) => set("emotional_expression", v)} />
//           <ShadcnSelect id="complexity" label="Response Complexity" value={beh.response_complexity ?? "default"} options={RESPONSE_COMPLEXITIES} onChange={(v) => set("response_complexity", v)} />
//           <ShadcnSelect id="lang-prof" label="Proficiency Level" value={beh.language_proficiency ?? "default"} options={LANGUAGE_PROFICIENCIES} onChange={(v) => set("language_proficiency", v)} />
//         </CardContent>
//       </Card> */}

// {/* 
//       <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
//         <CardHeader>
//           <div className="flex items-center gap-3">
//             <div className="rounded-xl bg-teal-50 dark:bg-teal-900/20 p-2.5 shrink-0">
//               <Languages className="h-5 w-5 text-teal-600 dark:text-teal-400" />
//             </div>
//             <div>
//               <CardTitle className="text-base">Language</CardTitle>
//               <CardDescription>Input and output language settings.</CardDescription>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent className="grid gap-5 sm:grid-cols-2">
//           <ShadcnSelect id="input-lang" label="Input Language" value={beh.input_language ?? "default"} options={COMMON_LANGUAGES} onChange={(v) => set("input_language", v)} />
//           <ShadcnSelect id="output-lang" label="Output Language" value={beh.output_language ?? "default"} options={COMMON_LANGUAGES} onChange={(v) => set("output_language", v)} />
//         </CardContent>
//       </Card> */}

//       {/* <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
//         <CardHeader>
//           <div className="flex items-center gap-3">
//             <div className="rounded-xl bg-blue-50 dark:bg-blue-900/20 p-2.5 shrink-0">
//               <Sliders className="h-5 w-5 text-blue-600 dark:text-blue-400" />
//             </div>
//             <div>
//               <CardTitle className="text-base">Model Parameters</CardTitle>
//               <CardDescription>Fine-tune how the AI model generates responses.</CardDescription>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent className="space-y-7">
//           <div className="grid gap-7 sm:grid-cols-2">
//             <SliderField
//               id="temperature"
//               label="Temperature"
//               description="Higher = creative, Lower = consistent."
//               value={beh.temperature}
//               min={0}
//               max={2}
//               step={0.1}
//               onChange={(v) => set("temperature", v)}
//             />
//             <SliderField
//               id="top-p"
//               label="Top P"
//               description="Nucleus sampling probability threshold."
//               value={beh.top_p}
//               min={0}
//               max={1}
//               step={0.05}
//               onChange={(v) => set("top_p", v)}
//             />
//           </div>

//           <div className="grid gap-5 sm:grid-cols-2">
//             <div className="grid gap-2">
//               <Label htmlFor="max-tokens">Max Tokens</Label>
//               <p className="text-xs text-muted-foreground -mt-1">Maximum tokens per response.</p>
//               <Input
//                 id="max-tokens"
//                 type="number"
//                 min={100}
//                 max={16000}
//                 value={beh.max_tokens}
//                 onChange={(e) => set("max_tokens", Number(e.target.value))}
//               />
//             </div>
//             <div className="grid gap-2">
//               <Label htmlFor="response-source">Response Source</Label>
//               <p className="text-xs text-muted-foreground -mt-1">Where the chatbot gets its answers.</p>
//               <Select value={beh.response_source} onValueChange={(v) => set("response_source", v)}>
//                 <SelectTrigger id="response-source">
//                   <SelectValue />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {RESPONSE_SOURCES.map((s) => (
//                     <SelectItem key={s.value} value={s.value}>
//                       {s.label}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//         </CardContent>
//       </Card> */}

//       {/* ADVANCED */}
//       <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
//         <CardHeader>
//           <div className="flex items-center gap-3">
//             <div className="rounded-xl bg-amber-50 dark:bg-amber-900/20 p-2.5 shrink-0">
//               <Zap className="h-5 w-5 text-amber-600 dark:text-amber-400" />
//             </div>
//             <div>
//               <CardTitle className="text-base">Prompts</CardTitle>
//               {/* <CardDescription>System role, persona prompt, and reasoning controls.</CardDescription> */}
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent className="space-y-5">
//           {/* <ToggleRow
//             id="adv-reasoning"
//             label="Enable Advanced Reasoning"
//             description="Use extended thinking / reasoning mode (where supported)."
//             checked={beh.enable_advanced_reasoning}
//             onCheckedChange={(v) => set("enable_advanced_reasoning", v)}
//           />
//           <ToggleRow
//             id="disable-suggest"
//             label="Disable Auto Suggest Questions"
//             description="Prevent the chatbot from showing suggested follow-up questions."
//             checked={beh.disable_auto_suggest_questions}
//             onCheckedChange={(v) => set("disable_auto_suggest_questions", v)}
//           /> */}

//           <div className="grid gap-2 pt-1">
//             <Label htmlFor="system-role">System Role</Label>
//             <p className="text-xs text-muted-foreground -mt-1">
//               {`Instructions sent at the system level to define the assistant's role.`}
//             </p>
//             <Textarea
//               id="system-role"
//               rows={4}
//               value={beh.system_role ?? ""}
//               onChange={(e) => set("system_role", e.target.value)}
//               placeholder="You are a helpful customer support assistant for Acme Corp…"
//               className="resize-y font-mono text-sm"
//             />
//           </div>

//           <div className="grid gap-2">
//             <Label htmlFor="persona-prompt">Persona Prompt</Label>
//             <p className="text-xs text-muted-foreground -mt-1">
//               Additional personality context injected alongside the system role.
//             </p>
//             <Textarea
//               id="persona-prompt"
//               rows={4}
//               value={beh.persona_prompt ?? ""}
//               onChange={(e) => set("persona_prompt", e.target.value)}
//               placeholder="You speak in a warm, friendly tone and always greet users by name…"
//               className="resize-y font-mono text-sm"
//             />
//           </div>

//           {/* <div className="grid gap-2">
//             <Label htmlFor="no-answer-msg">No Answer Message</Label>
//             <p className="text-xs text-muted-foreground -mt-1">
//               What to say when the bot cannot find an answer.
//             </p>
//             <Input
//               id="no-answer-msg"
//               value={beh.no_answer_message ?? ""}
//               onChange={(e) => set("no_answer_message", e.target.value)}
//               placeholder="I'm sorry, I don't have information on that topic."
//             />
//           </div> */}
//         </CardContent>
//       </Card>

//       {/* Save */}
//       <div className="flex justify-end pb-8">
//         <Button
//           onClick={handleSave}
//           disabled={isPending}
//           className="bg-blue-600 hover:bg-blue-700 gap-2 min-w-[130px]"
//         >
//           {isPending ? (
//             <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
//           ) : (
//             <Save className="h-4 w-4" />
//           )}
//           {saved ? "Saved!" : "Save Changes"}
//         </Button>
//       </div>
//     </div>
//   )
// }




// import { useParams } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Activity } from "lucide-react"

export default function AnalyticsPage() {
  // const params = useParams()

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 lg:p-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight">Persona</h1>
      </div>

      {/* Coming Soon Section */}
      <div className="flex flex-1 items-center justify-center min-h-[60vh]">
        <Card className="w-full max-w-xl border-0 shadow-none bg-transparent">
          <CardContent className="flex flex-col items-center justify-center gap-4 py-16 text-center">
            <div className="rounded-2xl bg-primary/10 p-5">
              <Activity className="h-14 w-14 text-primary" />
            </div>

            <div className="space-y-2">
              <h4 className="text-md font-semibold tracking-tight">
                Persona Coming Soon
              </h4>

              {/* <p className="max-w-md text-sm text-muted-foreground">
                We’re building powerful insights and reporting tools to help you
                track chatbot performance, conversations, and user engagement.
              </p> */}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}