import { BookOpen, LifeBuoy, ShoppingBag } from "lucide-react"

const scenarios = [
  { icon: <LifeBuoy className="size-5" />, title: "Support", text: "Help visitors find answers to common questions without making them search through every page." },
  { icon: <ShoppingBag className="size-5" />, title: "Product", text: "Explain features and guide people to the information they need to make a decision." },
  { icon: <BookOpen className="size-5" />, title: "Knowledge", text: "Make guides and documentation easier to explore through a simple conversation." },
]

export default function Testimonials() {
  return (
    <section id="customers" className="scroll-mt-20 border-y border-border bg-[#f7f8fa] px-5 py-24 dark:bg-[#0c0e12] sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">Made for real questions</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">Useful wherever questions come up.</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">Give people a clear path from curiosity to the right answer.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {scenarios.map((scenario) => (
            <article key={scenario.title} className="rounded-[24px] border border-border bg-card p-7">
              <div className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">{scenario.icon}</div>
              <h3 className="mt-10 text-xl font-semibold">{scenario.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{scenario.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
