"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { ThemeSwitch } from "@/components/theme-switch"

const links = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Integrations", href: "#integrations" },
  { label: "Stories", href: "#customers" },
  { label: "FAQ", href: "#faq" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-5 px-5 sm:px-8" aria-label="Main navigation">
        <Link href="/" className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight" onClick={() => setOpen(false)}>
          <span className="flex size-8 items-center justify-center rounded-lg bg-[#242938] text-sm font-bold text-white dark:bg-white dark:text-[#242938]">B</span>
          Beside AI
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{link.label}</a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeSwitch />
          <Link href="/login" className="hidden px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:inline-flex">Sign in</Link>
          <Link href="/signup" className="hidden h-9 items-center gap-1.5 rounded-full bg-foreground px-4 text-sm font-semibold text-background transition-opacity hover:opacity-85 sm:inline-flex">
            Get started <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="mobile-nav"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="flex size-9 items-center justify-center rounded-lg border border-border text-foreground lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-nav" className="border-t border-border bg-background px-5 pb-6 pt-3 shadow-lg lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="border-b border-border/70 py-3 text-sm font-medium">{link.label}</a>
            ))}
            <div className="flex gap-3 pt-5 sm:hidden">
              <Link href="/login" onClick={() => setOpen(false)} className="flex h-10 flex-1 items-center justify-center rounded-lg border border-border text-sm font-semibold">Sign in</Link>
              <Link href="/signup" onClick={() => setOpen(false)} className="flex h-10 flex-1 items-center justify-center rounded-lg bg-foreground text-sm font-semibold text-background">Get started</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
