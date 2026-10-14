import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

const options = [
  { title: "Explore", audience: "For your first assistant", items: ["Create your account", "Add knowledge sources", "Shape your assistant"], featured: false },
  { title: "Grow", audience: "For a growing support workflow", items: ["Build on your knowledge", "Review conversations", "Refine your experience"], featured: true },
  { title: "Scale", audience: "For a wider team", items: ["Organize more content", "Keep your team aligned", "Plan your rollout"], featured: false },
]

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">Get started</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">A starting point for every stage.</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">Start with one assistant and make it more useful as your content and conversations grow.</p>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {options.map((option) => (
            <article key={option.title} className={`flex flex-col rounded-[24px] border p-7 ${option.featured ? "border-indigo-400 bg-indigo-50/60 dark:border-indigo-400/40 dark:bg-indigo-400/5" : "border-border bg-card"}`}>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">{option.title}</span>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight">{option.audience}</h3>
              <ul className="mt-8 space-y-4 border-t border-border pt-7">
                {option.items.map((item) => <li key={item} className="flex items-center gap-3 text-sm"><Check className="size-4 shrink-0 text-indigo-600 dark:text-indigo-400" />{item}</li>)}
              </ul>
              <Link href="/signup" className={`mt-10 inline-flex h-11 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-colors ${option.featured ? "bg-indigo-600 text-white hover:bg-indigo-700" : "border border-border bg-background hover:bg-muted"}`}>Get started <ArrowRight className="size-4" /></Link>
            </article>
          ))}
        </div>
        <p className="mt-5 text-xs text-muted-foreground">Plan availability and billing are shown in your workspace when configured.</p>
      </div>
    </section>
  )
}
