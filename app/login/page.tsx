import type { Metadata } from "next";
import Link from "next/link";

import AuthShell from "@/components/site/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata: Metadata = {
  title: "Log in • Beside",
};

export default function LoginPage() {
  return (
    <AuthShell
      title="Log in"
      subtitle="Welcome back — let’s get you into your workspace."
      footerHint="New here?"
      footerLinkHref="/signup"
      footerLinkText="Create an account"
    >
      <form className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            required
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link
              href="#"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Forgot password?
            </Link>
          </div>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </div>

        <Button type="submit" className="h-11 w-full rounded-full">
          Log in
        </Button>

        <Button
          type="button"
          variant="outline"
          className="h-11 w-full rounded-full border-border/60"
        >
          Continue with Google
        </Button>
      </form>
    </AuthShell>
  );
}

