"use client"

import { useActionState, useState } from "react"
import { Eye, EyeOff, Loader2 } from "lucide-react"

import { signupAction, type AuthActionState } from "@/actions/auth.actions"
import { Button } from "@/components/ui/button"
import { AuthDivider, AuthField, AuthShell, GoogleSignInButton } from "@/components/site/auth-ui"

export default function SignupForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [state, formAction, isPending] = useActionState<AuthActionState, FormData>(signupAction, { ok: true })
  const fieldErrors = !state.ok ? state.fieldErrors ?? {} : {}

  return (
    <AuthShell
      eyebrow="Get started"
      title="Create your account"
      description="Use your email to create your workspace."
      footerText="Already have an account?"
      footerLink="Sign in"
      footerHref="/login"
    >
      <GoogleSignInButton label="Sign up with Google" />
      <AuthDivider />

      <form action={formAction} noValidate className="space-y-4">
        {!state.ok && !state.fieldErrors && (
          <p role="alert" className="rounded-xl border border-red-500/20 bg-red-500/10 px-3.5 py-3 text-sm text-red-600 dark:text-red-400">{state.message}</p>
        )}
        <AuthField
          id="signup-email"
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
          id="signup-password"
          name="password"
          label="Password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Create a password"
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
        <Button type="submit" disabled={isPending} className="mt-2 h-11 w-full rounded-xl bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400">
          {isPending ? <><Loader2 className="size-4 animate-spin" /> Creating account...</> : "Create account"}
        </Button>
      </form>
    </AuthShell>
  )
}
