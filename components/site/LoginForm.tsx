"use client"

import { useActionState, useState } from "react"
import { Eye, EyeOff, Loader2 } from "lucide-react"

import { loginAction, type AuthActionState } from "@/actions/auth.actions"
import { Button } from "@/components/ui/button"
import { AuthDivider, AuthField, AuthShell, GoogleSignInButton } from "@/components/site/auth-ui"

export default function LoginForm({ oauthError }: { oauthError?: string }) {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [state, formAction, isPending] = useActionState<AuthActionState, FormData>(loginAction, { ok: true })
  const fieldErrors = !state.ok ? state.fieldErrors ?? {} : {}

  return (
    <AuthShell
      eyebrow="Your workspace awaits"
      title="Welcome back"
      description="Sign in to continue where you left off."
      footerText="New to Beside?"
      footerLink="Create an account"
      footerHref="/signup"
    >
      {oauthError && <p role="alert" className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-3.5 py-3 text-sm text-red-600 dark:text-red-400">{oauthError}</p>}
      <GoogleSignInButton label="Continue with Google" />
      <AuthDivider />

      <form action={formAction} noValidate className="space-y-5">
        {!state.ok && !state.fieldErrors && (
          <p role="alert" className="rounded-xl border border-red-500/20 bg-red-500/10 px-3.5 py-3 text-sm text-red-600 dark:text-red-400">{state.message}</p>
        )}
        <AuthField
          id="login-email"
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={fieldErrors.email}
        />
        <AuthField
          id="login-password"
          name="password"
          label="Password"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={fieldErrors.password}
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          }
        />
        <Button type="submit" disabled={isPending} className="mt-1 h-11 w-full rounded-xl bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400">
          {isPending ? <><Loader2 className="size-4 animate-spin" /> Signing in...</> : "Sign in"}
        </Button>
      </form>
    </AuthShell>
  )
}
