// "use client";

// import { useActionState, useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Checkbox } from "@/components/ui/checkbox";
// import Link from "next/link";
// import { loginAction, type AuthActionState } from "@/actions/auth.actions";

// export default function LoginForm() {
//   const [rememberPassword, setRememberPassword] = useState(false);

//   const [state, formAction] = useActionState<AuthActionState, FormData>(
//     loginAction,
//     { ok: true }
//   );

//   return (
//     <div className="min-h-screen bg-background flex items-center justify-center">
//       <div className="flex w-full max-w-5xl overflow-hidden">
//         {/* Left Side */}
//         <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 relative overflow-hidden flex-col justify-between p-12 rounded-xl">
//           {/* Decorative Elements */}
//           <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full opacity-20 -mr-48 -mt-48" />
//           <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-400 rounded-full opacity-20 -ml-36 -mb-36" />

//           {/* Content */}
//           <div className="relative z-10">
//             <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 mb-12 border border-white/10">
//               <div className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center">
//                 <span className="text-white text-xs">⌘</span>
//               </div>

//               <span className="text-white text-sm font-medium">Beside</span>
//             </div>

//             <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
//               Designed for
//               <br />
//               Individuals
//             </h1>

//             <p className="text-blue-100 text-lg">
//               See the analytics and grow your data remotely, from anywhere!
//             </p>
//           </div>

//           {/* Bottom Illustration */}
//           <div className="relative z-10 flex items-center gap-4">
//             <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20" />
//             <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20" />
//             <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20" />
//           </div>
//         </div>

//         {/* Right Side */}
//         <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center bg-background">
//           <div className="max-w-md w-full mx-auto">
//             <h2 className="text-3xl font-bold text-foreground mb-6">
//               Login
//             </h2>

//             {/* Google Button */}
//             {/* <Button
//               variant="outline"
//               className="w-full h-11 rounded-xl font-medium mb-6 border-border bg-background hover:bg-muted text-foreground"
//             >
//               <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none">
//                 <path
//                   fill="#4285F4"
//                   d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
//                 />
//                 <path
//                   fill="#34A853"
//                   d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
//                 />
//                 <path
//                   fill="#FBBC05"
//                   d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
//                 />
//                 <path
//                   fill="#EA4335"
//                   d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
//                 />
//               </svg>

//               Sign in with Google
//             </Button> */}

//             {/* Divider */}
//             {/* <div className="flex items-center gap-4 mb-6">
//               <div className="flex-1 h-px bg-border" />

//               <span className="text-sm text-muted-foreground">
//                 or continue with email
//               </span>

//               <div className="flex-1 h-px bg-border" />
//             </div> */}

//             {/* Form */}
//             <form action={formAction} className="space-y-6">
//               {!state.ok ? (
//                 <div className="p-3 rounded-xl text-sm border border-red-500/20 bg-red-500/10 text-red-500">
//                   {state.message}
//                 </div>
//               ) : null}

//               {/* Email */}
//               <div className="space-y-2">
//                 <Label
//                   htmlFor="email"
//                   className="text-foreground font-medium"
//                 >
//                   Email address
//                 </Label>

//                 <Input
//                   id="email"
//                   name="email"
//                   type="email"
//                   placeholder="name@gmail.com"
//                   required
//                   className="h-11 rounded-xl border-border bg-muted/40 focus:bg-background"
//                 />
//               </div>

//               {/* Password */}
//               <div className="space-y-2">
//                 <div className="flex items-center justify-between">
//                   <Label
//                     htmlFor="password"
//                     className="text-foreground font-medium"
//                   >
//                     Password
//                   </Label>

//                   {/* <Link
//                     href="/forgot-password"
//                     className="text-sm text-blue-600 dark:text-blue-400 hover:opacity-80 font-medium"
//                   >
//                     Reset Password
//                   </Link> */}
//                 </div>

//                 <Input
//                   id="password"
//                   name="password"
//                   type="password"
//                   placeholder="••••••••••"
//                   required
//                   className="h-11 rounded-xl border-border bg-muted/40 focus:bg-background"
//                 />
//               </div>

//               {/* Remember */}
//               {/* <div className="flex items-center gap-2">
//                 <Checkbox
//                   id="remember"
//                   checked={rememberPassword}
//                   onCheckedChange={(checked) =>
//                     setRememberPassword(checked as boolean)
//                   }
//                 />

//                 <input
//                   type="hidden"
//                   name="remember"
//                   value={rememberPassword ? "on" : ""}
//                   readOnly
//                 />

//                 <label
//                   htmlFor="remember"
//                   className="text-sm text-muted-foreground cursor-pointer font-medium"
//                 >
//                   Remember Password
//                 </label>
//               </div> */}

//               {/* Login */}
//               <Button
//                 type="submit"
//                 className="w-full h-11 rounded-xl font-semibold"
//               >
//                 Login
//               </Button>
//             </form>

//             {/* Signup */}
//             <p className="mt-6 text-center text-muted-foreground">
//               {"Don't have an account? "}

//               <Link
//                 href="/signup"
//                 className="text-blue-600 dark:text-blue-400 hover:opacity-80 font-semibold"
//               >
//                 Sign up
//               </Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";
import { useState } from "react";
import { useActionState } from "react";
import { ArrowLeft, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { Eye, EyeOff, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import Link from "next/link";

import {
  loginAction,
  type AuthActionState,
} from "@/actions/auth.actions";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [clientErrors, setClientErrors] = useState<
    Partial<Record<"email" | "password", string>>
  >({});
  const [state, formAction, isPending] = useActionState<
    AuthActionState,
    FormData
  >(
    loginAction,
    { ok: true }
  );

  const serverFieldErrors = !state.ok ? state.fieldErrors ?? {} : {};
  const emailError = clientErrors.email ?? serverFieldErrors.email;
  const passwordError =
    clientErrors.password ?? serverFieldErrors.password;

  console.log("state", state)

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="flex w-full max-w-6xl overflow-hidden rounded-3xl lg:border lg:border-border/50 bg-background">
        {/* Left Side */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-12 bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
          {/* Glow Effects */}
          <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl" />

          {/* Top */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/40 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md px-4 py-2 shadow-sm">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white text-xs font-bold">
                B
              </div>

              <span className="text-sm font-semibold text-slate-800 dark:text-white">
                Beside AI
              </span>
            </div>

            <div className="mt-16 space-y-6">
              {/* <div className="inline-flex items-center gap-2 rounded-full bg-blue-600/10 text-blue-700 dark:text-blue-300 px-4 py-1.5 text-sm font-medium border border-blue-200/50 dark:border-blue-500/20">
                <Sparkles className="h-4 w-4" />
                Smart AI Workspace
              </div> */}

              <div>
                <h1 className="text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                  Welcome
                  <br />
                  back.
                </h1>

                <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-md">
                  Access your AI workspace, manage conversations, and build
                  smarter experiences from anywhere.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Cards */}
          <div className="relative z-10 grid grid-cols-3 gap-4">
            <div className="rounded-2xl border border-white/40 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md p-4">
              <Zap className="h-5 w-5 text-yellow-500 mb-3" />

              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Fast Setup
              </p>
            </div>

            <div className="rounded-2xl border border-white/40 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md p-4">
              <ShieldCheck className="h-5 w-5 text-emerald-500 mb-3" />

              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Secure Access
              </p>
            </div>

            <div className="rounded-2xl border border-white/40 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md p-4">
              <Sparkles className="h-5 w-5 text-violet-500 mb-3" />

              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                AI Powered
              </p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center bg-background">
          <div className="max-w-md w-full mx-auto">
            {/* Home Button */}
            <Link href="/">
              <Button
                variant="ghost"
                className="mb-6 -ml-3 text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Home
              </Button>
            </Link>

            {/* Heading */}
            <h2 className="text-3xl font-bold text-foreground mb-2">
              Login
            </h2>

            <p className="text-muted-foreground mb-8">
              Welcome back! Sign in to continue to your workspace.
            </p>

            {/* Form */}
            <form
              action={formAction}
              className="space-y-6"
              onSubmit={(e) => {
                const form = e.currentTarget;
                const formData = new FormData(form);
                const email = String(formData.get("email") || "").trim();
                const password = String(formData.get("password") || "");

                const nextErrors: typeof clientErrors = {};
                if (!email) nextErrors.email = "Email is required.";
                if (!password) nextErrors.password = "Password is required.";

                if (Object.keys(nextErrors).length > 0) {
                  e.preventDefault();
                  setClientErrors(nextErrors);
                } else if (Object.keys(clientErrors).length > 0) {
                  setClientErrors({});
                }
              }}
            >
              {!state.ok ? (
                <div className="p-3 rounded-xl text-sm border border-red-500/20 bg-red-500/10 text-red-500">
                  {state.message}
                </div>
              ) : null}

              {/* Email */}
              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-foreground font-medium"
                >
                  Email address <span className="text-red-500">*</span>
                </Label>

                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@gmail.com"
                  required
                  className={`h-11 rounded-xl border-border bg-muted/40 focus:bg-background ${
                    emailError
                      ? "border-red-500 focus-visible:border-red-500"
                      : ""
                  }`}
                  onChange={() =>
                    setClientErrors((prev) => {
                      if (!prev.email) return prev;
                      const next = { ...prev };
                      delete next.email;
                      return next;
                    })
                  }
                />
                {emailError ? (
                  <p className="text-sm text-red-500">{emailError}</p>
                ) : null}
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className="text-foreground font-medium"
                >
                  Password <span className="text-red-500">*</span>
                </Label>

                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••"
                    required
                    className={`h-11 rounded-xl border-border bg-muted/40 focus:bg-background pr-11 ${
                      passwordError
                        ? "border-red-500 focus-visible:border-red-500"
                        : ""
                    }`}
                  onChange={() =>
                    setClientErrors((prev) => {
                      if (!prev.password) return prev;
                      const next = { ...prev };
                      delete next.password;
                      return next;
                    })
                  }
                />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {passwordError ? (
                  <p className="text-sm text-red-500">{passwordError}</p>
                ) : null}
              </div>

              {/* Login */}
              <Button
                type="submit"
                className="w-full h-11 rounded-xl font-semibold"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Logging in...
                  </>
                ) : (
                  "Login"
                )}
              </Button>
            </form>

            {/* Signup */}
            <p className="mt-6 text-center text-muted-foreground">
              {"Don't have an account? "}

              <Link
                href="/signup"
                className="text-blue-600 dark:text-blue-400 hover:opacity-80 font-semibold"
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
