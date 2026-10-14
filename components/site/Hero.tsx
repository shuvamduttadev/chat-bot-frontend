import Link from "next/link"
import { ArrowRight, Check, CircleHelp, FileText, Link2, MessageCircle, Send, Sparkles } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-[#f7f8fa] dark:bg-[#0c0e12]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_35%,rgba(99,102,241,0.13),transparent_44%)] dark:bg-[radial-gradient(ellipse_at_72%_35%,rgba(99,102,241,0.16),transparent_44%)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1.03fr_0.97fr] lg:gap-16 lg:py-32">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300">
            <Sparkles className="size-3.5" /> AI support, made simple
          </span>
          <h1 className="mt-7 max-w-[620px] text-[clamp(2.75rem,5.5vw,4.75rem)] font-semibold leading-[1.06] tracking-[-0.045em]">
            A helpful answer, <span className="text-indigo-600 dark:text-indigo-400">every time.</span>
          </h1>
          <p className="mt-6 max-w-[520px] text-base leading-8 text-muted-foreground sm:text-lg">
            Create an AI assistant that knows your business. Bring your content together, shape the experience, and be there when customers need you.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/signup" className="inline-flex h-12 items-center gap-2 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400">
              Create your assistant <ArrowRight className="size-4" />
            </Link>
            <a href="#features" className="inline-flex h-12 items-center rounded-xl border border-border bg-card px-6 text-sm font-semibold transition-colors hover:bg-muted">Explore features</a>
          </div>
          <div className="mt-11 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><Check className="size-4 text-indigo-600 dark:text-indigo-400" /> Add your knowledge</span>
            <span className="inline-flex items-center gap-2"><Check className="size-4 text-indigo-600 dark:text-indigo-400" /> Match your brand</span>
            <span className="inline-flex items-center gap-2"><Check className="size-4 text-indigo-600 dark:text-indigo-400" /> Share anywhere</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[530px] lg:mx-0">
          <div className="rounded-[28px] border border-border bg-card p-4 shadow-[0_30px_90px_-45px_rgba(15,23,42,0.45)] dark:shadow-[0_30px_90px_-45px_rgba(0,0,0,0.95)] sm:p-6">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-600 text-white"><Sparkles className="size-5" /></div>
                <div><p className="text-sm font-semibold">Beside assistant</p><p className="text-xs text-muted-foreground">Here whenever you need help</p></div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"><span className="size-1.5 rounded-full bg-emerald-500" /> Online</span>
            </div>
            <div className="space-y-5 px-1 py-8 sm:py-10">
              <div className="flex justify-end"><p className="max-w-[78%] rounded-2xl rounded-br-md bg-muted px-4 py-3 text-sm">How can I get started?</p></div>
              <div className="flex items-start gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white"><Sparkles className="size-4" /></div>
                <div className="max-w-[82%] rounded-2xl rounded-tl-md border border-border bg-background px-4 py-3 text-sm leading-6 text-foreground">
                  Welcome! Tell me what you&apos;re looking for, and I&apos;ll point you in the right direction.
                  <div className="mt-3 border-t border-border pt-2 text-xs text-muted-foreground">Based on your knowledge base</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pl-11 text-xs text-muted-foreground">
                <span className="rounded-full border border-border px-3 py-1.5">Explore plans</span>
                <span className="rounded-full border border-border px-3 py-1.5">Contact support</span>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-sm text-muted-foreground">
              Ask anything... <Send className="size-4 text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          <div className="absolute -bottom-7 -left-6 hidden w-56 rounded-2xl border border-border bg-card p-4 shadow-xl sm:block">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold"><CircleHelp className="size-4 text-indigo-600" /> Knowledge connected</div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground"><FileText className="size-3.5" /> Help articles <Check className="ml-auto size-3.5 text-emerald-500" /></div>
            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground"><Link2 className="size-3.5" /> Website pages <Check className="ml-auto size-3.5 text-emerald-500" /></div>
          </div>
          <div className="absolute -right-4 top-8 hidden size-10 items-center justify-center rounded-xl border border-border bg-card shadow-lg sm:flex"><MessageCircle className="size-5 text-indigo-600" /></div>
        </div>
      </div>
    </section>
  )
}
