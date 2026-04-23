import type { Metadata } from "next";

import { SignUp } from "@clerk/nextjs";

import AuthShell from "@/components/site/AuthShell";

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
      <SignUp
        routing="path"
        path="/signup"
        signInUrl="/login"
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
            dividerText: "text-muted-foreground",
            dividerLine: "bg-border/50",
          },
        }}
      />
    </AuthShell>
  );
}
