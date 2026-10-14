const steps = [
  { number: "01", title: "Add your content", description: "Give your assistant the pages, files, and text it should know." },
  { number: "02", title: "Make it yours", description: "Choose a look that feels consistent with your brand." },
  { number: "03", title: "Share your assistant", description: "Put helpful answers within reach of your visitors." },
  { number: "04", title: "Keep improving", description: "Use conversations to see what people need next." },
]

export default function Stats() {
  return (
    <section className="border-y border-border bg-[#f7f8fa] px-5 py-20 dark:bg-[#0c0e12] sm:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">A simpler workflow</p><h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">From your knowledge to their answer.</h2></div>
          <p className="max-w-sm text-sm leading-7 text-muted-foreground">Everything you need to get an assistant ready, presented in four clear steps.</p>
        </div>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number} className="rounded-2xl border border-border bg-card p-6">
              <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{step.number}</span>
              <h3 className="mt-8 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
