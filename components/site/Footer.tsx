import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"

const columns = [
  { title: "Explore", links: [{ label: "Features", href: "#features" }, { label: "Getting started", href: "#pricing" }, { label: "Knowledge", href: "#integrations" }] },
  { title: "Learn", links: [{ label: "Use cases", href: "#customers" }, { label: "FAQ", href: "#faq" }] },
  { title: "Account", links: [{ label: "Sign in", href: "/login" }, { label: "Create account", href: "/signup" }] },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 border-b border-border py-12 sm:flex-row sm:items-center sm:justify-between">
          <div><h2 className="text-2xl font-semibold tracking-tight">Ready to make support feel simpler?</h2><p className="mt-2 text-sm text-muted-foreground">Create an assistant that grows with your knowledge.</p></div>
          <Link href="/signup" className="inline-flex h-11 w-fit items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white hover:bg-indigo-700">Get started <ArrowRight className="size-4" /></Link>
        </div>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div><Link href="/" className="inline-flex items-center gap-2 text-base font-semibold"><span className="flex size-9 items-center justify-center rounded-xl bg-indigo-600 text-white"><Sparkles className="size-4" /></span>Beside AI</Link><p className="mt-4 max-w-xs text-sm leading-7 text-muted-foreground">Helpful answers, closer to the people who need them.</p></div>
          {columns.map((column) => <div key={column.title}><h3 className="text-sm font-semibold">{column.title}</h3><ul className="mt-4 space-y-3">{column.links.map((link) => <li key={link.label}><Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{link.label}</Link></li>)}</ul></div>)}
        </div>
        <div className="border-t border-border py-6 text-xs text-muted-foreground">© {new Date().getFullYear()} Beside AI. All rights reserved.</div>
      </div>
    </footer>
  )
}
