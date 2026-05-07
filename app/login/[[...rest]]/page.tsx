import type { Metadata } from "next";

import LoginForm from "@/components/site/LoginForm";

export const metadata: Metadata = {
  title: "Log in • Beside",
};

export default function LoginPage() {
  return <LoginForm />;
}
