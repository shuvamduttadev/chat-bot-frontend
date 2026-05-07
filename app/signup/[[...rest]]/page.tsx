import type { Metadata } from "next";

import AuthShell from "@/components/site/AuthShell";
import SignupForm from "@/components/ui/SignupForm";

export const metadata: Metadata = {
  title: "Sign up • Beside",
};

export default function SignupPage() {
  return (
    <AuthShell>
      <SignupForm />
    </AuthShell>
  );
}
