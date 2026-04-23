import type { Metadata } from "next";

import AuthShell from "@/components/site/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata: Metadata = {
  title: "Sign up • Beside",
};

export default function SignupPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Start free and customize everything later."
      footerHint="Already have an account?"
      footerLinkHref="/login"
      footerLinkText="Log in"
    >
      <form className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="Alex Johnson"
            autoComplete="name"
            required
          />
        </div>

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
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
          />
        </div>

        <Button type="submit" className="h-11 w-full rounded-full">
          Sign up
        </Button>

        <p className="text-xs leading-relaxed text-muted-foreground">
          By creating an account, you agree to our Terms and acknowledge our
          Privacy Policy.
        </p>
      </form>
    </AuthShell>
  );
}

