import Link from "next/link"
import { ArrowRight, FileText, MessageCircle, Sparkles } from "lucide-react"

export default function CustomerStory() {
  return (
    <section className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-[0.8fr_1.2fr]">
        <div className="flex min-h-[310px] flex-col justify-between rounded-[24px] bg-indigo-600 p-8 text-white">
          <Sparkles className="size-7" />
          <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-200">A better first impression</p><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Be there for the next question.</h2></div>
        </div>
        <div className="flex flex-col rounded-[24px] border border-border bg-card p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">A simple example</p>
          <p className="mt-6 max-w-xl text-xl font-medium leading-9 sm:text-2xl">A visitor asks about setup. Your assistant finds the relevant guide, explains the first step, and leaves the conversation ready for your team to review.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2"><MessageCircle className="size-3.5" /> Question</span>
            <ArrowRight className="size-3.5" />
            <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2"><FileText className="size-3.5" /> Relevant content</span>
            <ArrowRight className="size-3.5" />
            <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2"><Sparkles className="size-3.5" /> Helpful answer</span>
          </div>
          <Link href="/signup" className="mt-auto inline-flex items-center gap-2 pt-10 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400">Create your assistant <ArrowRight className="size-4" /></Link>
        </div>
      </div>
    </section>
  )
}
