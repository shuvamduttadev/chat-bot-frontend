"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login:", { email, password });
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="space-y-2 mb-6">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Log in
        </h2>
        <p className="text-sm text-muted-foreground">
          Welcome back — let's get you into your workspace.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <Button type="submit" className="w-full rounded-full">
          Log in
        </Button>
      </form>

      <div className="mt-6 text-center">
        <Link
          href="/signup"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Don't have an account?{" "}
          <span className="font-medium text-foreground underline underline-offset-4">
            Sign up
          </span>
        </Link>
      </div>
    </div>
  );
}