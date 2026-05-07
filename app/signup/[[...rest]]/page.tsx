import type { Metadata } from "next";

import SignupForm from "@/components/site/SignupForm";

export const metadata: Metadata = {
  title: "Sign up • Beside",
};

export default function SignupPage() {
  return <SignupForm />;
}
