import type { Metadata } from "next";

import { SignIn } from "@clerk/nextjs";

import AuthShell from "@/components/site/AuthShell";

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
      <SignIn
        routing="path"
        path="/login"
        signUpUrl="/signup"
        appearance={{
          elements: {
            rootBox: "w-full",
            main: "w-full bg-transparent shadow-none border-0",
            cardBox: "w-full bg-transparent shadow-none border-0 p-0",
            card: "w-full bg-transparent shadow-none border-0 p-0",
            header: "hidden",
            footer: "hidden",
            socialButtonsBlockButton:
              "rounded-full border border-border/60 bg-background hover:bg-muted",
            formButtonPrimary:
              "rounded-full bg-primary text-primary-foreground hover:bg-primary/80",
            formFieldInput:
              "rounded-3xl border-border/60 bg-background focus-visible:ring-ring/30",
            formFieldLabel: "text-foreground",
            formFieldAction:
              "text-muted-foreground hover:text-foreground transition-colors",
            dividerText: "text-muted-foreground",
            dividerLine: "bg-border/50",
          },
        }}
      />
    </AuthShell>
  );
}
