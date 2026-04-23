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
            card: "shadow-none border border-neutral-200",  // Tailwind classes
            rootBox: "shadow-none",
          },
        }}
      />
    </AuthShell>
  );
}
