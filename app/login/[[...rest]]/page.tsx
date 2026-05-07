import type { Metadata } from "next";

import AuthShell from "@/components/site/AuthShell";
import LoginForm from "@/components/ui/LoginForm";

export const metadata: Metadata = {
  title: "Log in • Beside",
};

export default function LoginPage() {
  return (
    <AuthShell>
      <LoginForm />
    </AuthShell>
  );
}
