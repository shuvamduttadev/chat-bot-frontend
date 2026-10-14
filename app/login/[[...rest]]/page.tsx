import type { Metadata } from "next";

import LoginForm from "@/components/site/LoginForm";

export const metadata: Metadata = {
  title: "Log in • Beside",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ oauth_error?: string }> }) {
  const { oauth_error } = await searchParams;
  const oauthError = oauth_error === "account_exists"
    ? "This email already has an account. Sign in with your password."
    : oauth_error
      ? "Google sign-in failed. Please try again."
      : undefined;
  return <LoginForm oauthError={oauthError} />;
}
