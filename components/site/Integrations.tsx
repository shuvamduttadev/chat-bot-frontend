import { FileText, Globe2, MessageSquareText, PanelRight } from "lucide-react"

const sources = [
  { icon: <Globe2 className="size-5" />, title: "Website links", description: "Bring your existing pages into your assistant's knowledge." },
  { icon: <FileText className="size-5" />, title: "Documents", description: "Use the files your team already shares and maintains." },
  { icon: <MessageSquareText className="size-5" />, title: "Written answers", description: "Add direct answers for the questions you hear most often." },
  { icon: <PanelRight className="size-5" />, title: "Website widget", description: "Give visitors an easy place to start a conversation." },
]

export default function Integrations() {
  return (
    <section id="integrations" className="scroll-mt-20 px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">Connect the pieces</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">Your content, working together.</h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">The best answers begin with the information you already have. Bring it into one place and make it easier to find.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {sources.map((source) => (
              <div key={source.title} className="rounded-2xl border border-border bg-card p-6">
                <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">{source.icon}</div>
                <h3 className="mt-6 text-base font-semibold">{source.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{source.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
