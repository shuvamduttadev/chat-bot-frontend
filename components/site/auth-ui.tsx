"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ThemeSwitch } from "@/components/theme-switch"
import { cn } from "@/lib/utils"

export function AuthShell({
  eyebrow,
  title,
  description,
  children,
  footerText,
  footerLink,
  footerHref,
}: {
  eyebrow: string
  title: string
  description: string
  children: React.ReactNode
  footerText: string
  footerLink: string
  footerHref: string
}) {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-[#f7f8fa] text-foreground dark:bg-[#0c0e12]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(79,70,229,0.08),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(129,140,248,0.09),transparent_65%)]" />
      <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
        <Link href="/" className="inline-flex items-center gap-2.5 rounded-lg text-sm font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
          <span className="flex size-8 items-center justify-center rounded-lg bg-[#242938] text-sm font-bold text-white dark:bg-white dark:text-[#242938]">B</span>
          Beside AI
        </Link>
        <div className="flex items-center gap-5">
          <Link href="/" className="hidden items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-flex">
            Home <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <ThemeSwitch />
        </div>
      </header>

      <main className="relative flex flex-1 items-center justify-center px-5 py-10 sm:py-14">
        <div className="w-full max-w-[432px]">
          <div className="mb-8 text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">{eyebrow}</p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-[34px]">{title}</h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
          </div>
          <div className="rounded-[24px] border border-border/80 bg-card p-6 shadow-[0_18px_60px_-36px_rgba(15,23,42,0.35)] dark:shadow-[0_18px_60px_-36px_rgba(0,0,0,0.8)] sm:p-8">
            {children}
          </div>
          <p className="mt-7 text-center text-sm text-muted-foreground">
            {footerText}{" "}
            <Link href={footerHref} className="font-semibold text-foreground underline-offset-4 hover:underline">{footerLink}</Link>
          </p>
        </div>
      </main>
      <footer className="relative px-5 pb-6 text-center text-xs text-muted-foreground/80">A calmer way to build with AI.</footer>
    </div>
  )
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path fill="#4285F4" d="M21.6 12.23c0-.71-.06-1.43-.18-2.1H12v3.98h5.39a4.6 4.6 0 0 1-2 3.01v2.51h3.24c1.9-1.75 2.97-4.33 2.97-7.4Z" />
      <path fill="#34A853" d="M12 22c2.7 0 4.98-.9 6.64-2.37l-3.25-2.51c-.9.6-2.05.95-3.39.95a6 6 0 0 1-5.64-4.16H3.02v2.59A10 10 0 0 0 12 22Z" />
      <path fill="#FBBC05" d="M6.36 13.91a6 6 0 0 1 0-3.82V7.5H3.02a10 10 0 0 0 0 9l3.34-2.59Z" />
      <path fill="#EA4335" d="M12 5.93c1.47 0 2.78.5 3.82 1.5l2.87-2.87A9.56 9.56 0 0 0 12 2a10 10 0 0 0-8.98 5.5l3.34 2.59A6 6 0 0 1 12 5.93Z" />
    </svg>
  )
}

export function GoogleSignInButton({ label }: { label: string }) {
  return (
    <a
      href="/api/auth/google"
      className="flex h-11 w-full items-center justify-center gap-3 rounded-xl border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <GoogleMark />
      {label}
    </a>
  )
}

export function AuthDivider() {
  return (
    <div className="my-6 flex items-center gap-4 text-xs text-muted-foreground">
      <span className="h-px flex-1 bg-border" />
      <span>or continue with email</span>
      <span className="h-px flex-1 bg-border" />
    </div>
  )
}

export function AuthField({ label, error, trailing, className, ...props }: React.ComponentProps<typeof Input> & {
  label: string
  error?: string
  trailing?: React.ReactNode
}) {
  const errorId = `${props.id}-error`
  return (
    <div className="space-y-2">
      <Label htmlFor={props.id} className="text-sm font-medium">{label}</Label>
      <div className="relative">
        <Input
          {...props}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "h-11 rounded-xl border-border bg-background px-3.5 focus-visible:bg-background",
            trailing && "pr-11",
            error && "border-red-500 focus-visible:border-red-500",
            className
          )}
        />
        {trailing && <div className="absolute inset-y-0 right-1 flex items-center">{trailing}</div>}
      </div>
      {error && <p id={errorId} role="alert" className="text-xs text-red-500">{error}</p>}
    </div>
  )
}
