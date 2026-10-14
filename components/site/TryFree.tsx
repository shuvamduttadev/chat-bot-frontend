import Link from "next/link"
import { ArrowRight, Check, Sparkles } from "lucide-react"

export default function TryFree() {
  return (
    <section className="border-y border-border bg-[#f7f8fa] px-5 py-24 dark:bg-[#0c0e12] sm:px-8 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">Ready when you are</p>
          <h2 className="mt-4 max-w-lg text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">Make every visit feel more helpful.</h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">Bring your best answers closer to the people looking for them. Create your assistant and start shaping its knowledge.</p>
          <div className="mt-7 space-y-3 text-sm">
            {["One place for your content", "A look that fits your brand", "A simple way to review conversations"].map((item) => <p key={item} className="flex items-center gap-2"><Check className="size-4 text-indigo-600 dark:text-indigo-400" />{item}</p>)}
          </div>
          <Link href="/signup" className="mt-9 inline-flex h-12 items-center gap-2 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-indigo-700">Create your account <ArrowRight className="size-4" /></Link>
        </div>
        <div className="relative rounded-[28px] border border-indigo-200 bg-indigo-100/60 p-5 dark:border-indigo-400/20 dark:bg-indigo-400/5 sm:p-8">
          <div className="rounded-[22px] border border-border bg-card p-5 shadow-xl sm:p-7">
            <div className="flex items-center gap-3 border-b border-border pb-5"><div className="flex size-10 items-center justify-center rounded-xl bg-indigo-600 text-white"><Sparkles className="size-5" /></div><div><p className="text-sm font-semibold">Your assistant</p><p className="text-xs text-muted-foreground">Knowledge preview</p></div></div>
            <div className="mt-6 rounded-2xl rounded-bl-md border border-border bg-background p-4 text-sm leading-7">Hi! I can help you explore our product, find documentation, or get in touch with the team.</div>
            <div className="mt-5 ml-auto max-w-[78%] rounded-2xl rounded-br-md bg-indigo-600 p-4 text-sm text-white">Where do I get started?</div>
            <div className="mt-5 rounded-2xl rounded-bl-md border border-border bg-background p-4 text-sm leading-7">You can start with the getting started guide, or tell me what you want to build.</div>
            <div className="mt-6 rounded-xl border border-border px-4 py-3 text-sm text-muted-foreground">Ask a question...</div>
          </div>
        </div>
      </div>
    </section>
  )
}
