"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import { loginAction, type AuthActionState } from "@/actions/auth.actions";

export default function LoginForm() {
  const [rememberPassword, setRememberPassword] = useState(false);
  const [state, formAction] = useActionState<AuthActionState, FormData>(loginAction, { ok: true });

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="flex w-full max-w-5xl overflow-hidden">
        {/* Left Side - Blue Section */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 relative overflow-hidden flex-col justify-between p-12 rounded-xl">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full opacity-20 -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-400 rounded-full opacity-20 -ml-36 -mb-36"></div>

          {/* Content */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 mb-12">
              <div className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center">
                <span className="text-white text-xs">⌘</span>
              </div>
              <span className="text-white text-sm font-medium">Beside</span>
            </div>

            <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
              Designed for<br />Individuals
            </h1>
            <p className="text-blue-100 text-lg">
              See the analytics and grow your data remotely, from anywhere!
            </p>
          </div>

          {/* Bottom Illustration */}
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20"></div>
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20"></div>
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20"></div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Login</h2>

            <Button
              variant="outline"
              className="w-full h-11 border-slate-300 rounded-xl font-medium text-slate-700 mb-6"
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Sign in with Google
            </Button>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 h-px bg-slate-300"></div>
              <span className="text-sm text-slate-500">or continue with email</span>
              <div className="flex-1 h-px bg-slate-300"></div>
            </div>

            <form action={formAction} className="space-y-6">
              {!state.ok ? (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                  {state.message}
                </div>
              ) : null}
              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-700 font-medium">
                  Email address
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@gmail.com"
                  required
                  className="h-11 rounded-xl border-slate-300 bg-slate-50 focus:bg-white"
                />
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-slate-700 font-medium">
                    Password
                  </Label>
                  <Link
                    href="/forgot-password"
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Reset Password
                  </Link>
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••••"
                  required
                  className="h-11 rounded-xl border-slate-300 bg-slate-50 focus:bg-white"
                />
              </div>

              {/* Remember Password */}
              <div className="flex items-center gap-2">
                <Checkbox
                  id="remember"
                  checked={rememberPassword}
                  onCheckedChange={(checked) => setRememberPassword(checked as boolean)}
                />
                <input type="hidden" name="remember" value={rememberPassword ? "on" : ""} readOnly />
                <label
                  htmlFor="remember"
                  className="text-sm text-slate-600 cursor-pointer font-medium"
                >
                  Remember Password
                </label>
              </div>

              {/* Login Button */}
              <Button
                type="submit"
                className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl"
              >
                Login
              </Button>
            </form>

            {/* Signup Link */}
            <p className="mt-6 text-center text-slate-600">
              {"Don't have an account?"}
              <Link
                href="/signup"
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
