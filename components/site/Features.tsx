import type { ReactNode } from "react"
import { ArrowUpRight, BarChart3, FileText, Globe2, MessageSquareText, Palette, Sparkles } from "lucide-react"

function FeatureCard({ icon, label, title, description, children }: { icon: ReactNode; label: string; title: string; description: string; children: ReactNode }) {
  return (
    <article className="flex min-h-[390px] flex-col overflow-hidden rounded-[24px] border border-border bg-card p-6 sm:p-7">
      <div className="flex items-center justify-between">
        <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">{icon}</div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{label}</span>
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{description}</p>
      <div className="mt-auto pt-7">{children}</div>
    </article>
  )
}

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">Everything in one place</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">Build an assistant that feels like yours.</h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-muted-foreground">Give your assistant useful context, make it look at home, and keep improving the experience from one workspace.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <FeatureCard icon={<FileText className="size-5" />} label="01 / Knowledge" title="Start with what you know" description="Bring together website links, files, and text so answers are grounded in your content.">
            <div className="space-y-2 rounded-2xl border border-border bg-background p-4 shadow-sm">
              {[
                { icon: <Globe2 className="size-4 text-sky-500" />, name: "Website pages", detail: "Links" },
                { icon: <FileText className="size-4 text-indigo-500" />, name: "Product guide.pdf", detail: "File" },
                { icon: <MessageSquareText className="size-4 text-emerald-500" />, name: "Common questions", detail: "Text" },
              ].map((source) => (
                <div key={source.name} className="flex items-center gap-3 rounded-lg border border-border/60 px-3 py-2 text-sm">
                  {source.icon}<span className="font-medium">{source.name}</span><span className="ml-auto text-xs text-muted-foreground">{source.detail}</span>
                </div>
              ))}
            </div>
          </FeatureCard>

          <FeatureCard icon={<Palette className="size-5" />} label="02 / Appearance" title="Make it look like your brand" description="Adjust the colors and presentation of the widget for a seamless experience.">
            <div className="rounded-2xl border border-border bg-background p-4 shadow-sm">
              <div className="flex items-center justify-between text-xs font-medium"><span>Assistant appearance</span><span className="text-muted-foreground">Preview</span></div>
              <div className="mt-4 flex items-center gap-2"><span className="size-7 rounded-full bg-indigo-600 ring-2 ring-indigo-300 ring-offset-2 ring-offset-background" /><span className="size-7 rounded-full bg-emerald-500" /><span className="size-7 rounded-full bg-slate-800" /><span className="size-7 rounded-full bg-rose-400" /></div>
              <div className="mt-5 flex items-center gap-3 rounded-xl border border-border bg-card p-3"><div className="flex size-9 items-center justify-center rounded-lg bg-indigo-600 text-white"><Sparkles className="size-4" /></div><div><p className="text-xs font-semibold">How can we help?</p><p className="text-[11px] text-muted-foreground">Ask us anything.</p></div></div>
            </div>
          </FeatureCard>

          <FeatureCard icon={<MessageSquareText className="size-5" />} label="03 / Conversations" title="Keep conversations in view" description="See what visitors ask and stay close to the questions that matter most.">
            <div className="space-y-2 rounded-2xl border border-border bg-background p-4 shadow-sm">
              {["How do I get started?", "Can I change my plan?", "Where can I find the guide?"].map((question, index) => (
                <div key={question} className="flex items-center gap-3 rounded-lg px-2 py-1.5 text-xs"><span className="flex size-7 items-center justify-center rounded-full bg-indigo-50 font-semibold text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">{index + 1}</span><span className="truncate">{question}</span><span className="ml-auto size-1.5 rounded-full bg-emerald-500" /></div>
              ))}
            </div>
          </FeatureCard>

          <FeatureCard icon={<BarChart3 className="size-5" />} label="04 / Insights" title="Learn from every interaction" description="Review patterns and use them to improve your content and support experience.">
            <div className="rounded-2xl border border-border bg-background p-4 shadow-sm">
              <div className="flex items-center justify-between"><span className="text-xs font-medium">Activity overview</span><ArrowUpRight className="size-4 text-muted-foreground" /></div>
              <div className="mt-5 flex h-20 items-end gap-2 border-b border-border pb-1">
                {[38, 55, 43, 67, 50, 76, 62, 88, 72, 95, 78, 100].map((height, index) => <span key={index} className="flex-1 rounded-t bg-indigo-500/70 dark:bg-indigo-400/70" style={{ height: `${height}%` }} />)}
              </div>
              <div className="mt-2 flex justify-between text-[10px] text-muted-foreground"><span>Earlier</span><span>Recent</span></div>
            </div>
          </FeatureCard>
        </div>
      </div>
    </section>
  )
}
