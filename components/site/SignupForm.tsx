// "use client";

// import { useActionState, useState } from "react";
// import { Eye, EyeOff } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Checkbox } from "@/components/ui/checkbox";
// import Link from "next/link";
// import { signupAction, type AuthActionState } from "@/actions/auth.actions";

// export default function SignupForm() {
//   const [agreeToTerms, setAgreeToTerms] = useState(false);

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const [state, formAction] = useActionState<AuthActionState, FormData>(
//     signupAction,
//     { ok: true }
//   );

//   return (
//     <div className="min-h-screen bg-background flex items-center justify-center">
//       <div className="flex w-full max-w-5xl overflow-hidden">
//         {/* Left Side */}
//         <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 relative overflow-hidden flex-col justify-between p-12 rounded-xl">
//           <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full opacity-20 -mr-48 -mt-48" />
//           <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-400 rounded-full opacity-20 -ml-36 -mb-36" />

//           <div className="relative z-10">
//             <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 mb-12 border border-white/10">
//               <div className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center">
//                 <span className="text-white text-xs">⌘</span>
//               </div>

//               <span className="text-white text-sm font-medium">Beside</span>
//             </div>

//             <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
//               Join Thousands
//               <br />
//               of Teams
//             </h1>

//             <p className="text-blue-100 text-lg">
//               Start free and customize everything later. No credit card
//               required!
//             </p>
//           </div>

//           <div className="relative z-10 flex items-center gap-4">
//             <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20" />
//             <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20" />
//             <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20" />
//           </div>
//         </div>

//         {/* Right Side */}
//         <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center  bg-background">
//           <div className="max-w-md w-full mx-auto">
//             <h2 className="text-3xl font-bold text-foreground mb-2">
//               Create Account
//             </h2>

//             <p className="text-muted-foreground mb-6">
//               Create your account and get started in minutes.
//             </p>

//             {/* Google Button */}
//             {/* <Button
//               variant="outline"
//               className="w-full h-11 rounded-xl font-medium mb-6 border-border bg-background hover:bg-muted text-foreground"
//             >
//               Sign up with Google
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
//             <form action={formAction} className="space-y-4">
//               {!state.ok ? (
//                 <div className="p-3 rounded-xl text-sm border border-red-500/20 bg-red-500/10 text-red-500">
//                   {state.message}
//                 </div>
//               ) : null}

//               {/* Name */}
//               <div className="space-y-2">
//                 <Label htmlFor="name" className="text-foreground font-medium">
//                   Full Name
//                 </Label>

//                 <Input
//                   id="name"
//                   name="name"
//                   type="text"
//                   placeholder="John Doe"
//                   required
//                   className="h-11 rounded-xl border-border bg-muted/40 focus:bg-background"
//                 />
//               </div>

//               {/* Email */}
//               <div className="space-y-2">
//                 <Label htmlFor="email" className="text-foreground font-medium">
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
//                 <Label
//                   htmlFor="password"
//                   className="text-foreground font-medium"
//                 >
//                   Password
//                 </Label>

//                 <div className="relative">
//                   <Input
//                     id="password"
//                     name="password"
//                     type={showPassword ? "text" : "password"}
//                     placeholder="••••••••••"
//                     required
//                     className="h-11 rounded-xl border-border bg-muted/40 focus:bg-background pr-11"
//                   />

//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
//                   >
//                     {showPassword ? (
//                       <EyeOff className="h-5 w-5" />
//                     ) : (
//                       <Eye className="h-5 w-5" />
//                     )}
//                   </button>
//                 </div>
//               </div>

//               {/* Confirm Password */}
//               <div className="space-y-2">
//                 <Label
//                   htmlFor="confirmPassword"
//                   className="text-foreground font-medium"
//                 >
//                   Confirm Password
//                 </Label>

//                 <div className="relative">
//                   <Input
//                     id="confirmPassword"
//                     name="confirmPassword"
//                     type={showConfirmPassword ? "text" : "password"}
//                     placeholder="••••••••••"
//                     required
//                     className="h-11 rounded-xl border-border bg-muted/40 focus:bg-background pr-11"
//                   />

//                   <button
//                     type="button"
//                     onClick={() =>
//                       setShowConfirmPassword(!showConfirmPassword)
//                     }
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
//                   >
//                     {showConfirmPassword ? (
//                       <EyeOff className="h-5 w-5" />
//                     ) : (
//                       <Eye className="h-5 w-5" />
//                     )}
//                   </button>
//                 </div>
//               </div>

//               {/* Terms */}
//               {/* <div className="flex items-start gap-2 pt-2">
//                 <Checkbox
//                   id="terms"
//                   checked={agreeToTerms}
//                   onCheckedChange={(checked) =>
//                     setAgreeToTerms(checked as boolean)
//                   }
//                 />

//                 <input
//                   type="hidden"
//                   name="terms"
//                   value={agreeToTerms ? "on" : ""}
//                   readOnly
//                 />

//                 <label
//                   htmlFor="terms"
//                   className="text-sm text-muted-foreground cursor-pointer leading-relaxed"
//                 >
//                   I agree to the{" "}
//                   <Link
//                     href="/terms"
//                     className="text-blue-600 dark:text-blue-400 hover:opacity-80 font-medium"
//                   >
//                     Terms of Service
//                   </Link>{" "}
//                   and{" "}
//                   <Link
//                     href="/privacy"
//                     className="text-blue-600 dark:text-blue-400 hover:opacity-80 font-medium"
//                   >
//                     Privacy Policy
//                   </Link>
//                 </label>
//               </div> */}

//               {/* Submit */}
//               <Button
//                 type="submit"
//                 className="w-full h-11 rounded-xl font-semibold mt-6"
//               >
//                 Create Account
//               </Button>
//             </form>

//             {/* Login */}
//             <p className="mt-6 text-center text-muted-foreground">
//               Already have an account?{" "}
//               <Link
//                 href="/login"
//                 className="text-blue-600 dark:text-blue-400 hover:opacity-80 font-semibold"
//               >
//                 Log in
//               </Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import { useActionState, useState } from "react";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import Link from "next/link";

import {
  signupAction,
  type AuthActionState,
} from "@/actions/auth.actions";

export default function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [clientErrors, setClientErrors] = useState<
    Partial<
      Record<"name" | "email" | "password" | "confirmPassword", string>
    >
  >({});

  const [state, formAction, isPending] = useActionState<
    AuthActionState,
    FormData
  >(signupAction, { ok: true });

  const serverFieldErrors = !state.ok ? state.fieldErrors ?? {} : {};
  const nameError = clientErrors.name ?? serverFieldErrors.name;
  const emailError = clientErrors.email ?? serverFieldErrors.email;
  const passwordError =
    clientErrors.password ?? serverFieldErrors.password;
  const confirmPasswordError =
    clientErrors.confirmPassword ??
    serverFieldErrors.confirmPassword;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Removed border on mobile */}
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
                AI Powered Platform
              </div> */}

              <div>
                <h1 className="text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                  Create your
                  <br />
                  workspace.
                </h1>

                <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-md">
                  Build AI assistants, manage conversations, and customize your
                  experience — all from one modern dashboard.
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
              Create Account
            </h2>

            <p className="text-muted-foreground mb-8">
              Create your account and get started in minutes.
            </p>

            {/* Form */}
            <form
              action={formAction}
              className="space-y-4"
              onSubmit={(e) => {
                const form = e.currentTarget;
                const formData = new FormData(form);
                const name = String(formData.get("name") || "").trim();
                const email = String(formData.get("email") || "").trim();
                const password = String(formData.get("password") || "");
                const confirmPassword = String(
                  formData.get("confirmPassword") || ""
                );

                const nextErrors: typeof clientErrors = {};
                if (!name) nextErrors.name = "Full name is required.";
                if (!email) nextErrors.email = "Email is required.";
                if (!password) nextErrors.password = "Password is required.";
                if (!confirmPassword)
                  nextErrors.confirmPassword =
                    "Please confirm your password.";
                if (
                  password &&
                  confirmPassword &&
                  password !== confirmPassword
                ) {
                  nextErrors.confirmPassword = "Passwords do not match.";
                }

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

              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground font-medium">
                  Full Name <span className="text-red-500">*</span>
                </Label>

                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  required
                  className={`h-11 rounded-xl border-border bg-muted/40 focus:bg-background ${
                    nameError
                      ? "border-red-500 focus-visible:border-red-500"
                      : ""
                  }`}
                  onChange={() =>
                    setClientErrors((prev) => {
                      if (!prev.name) return prev;
                      const next = { ...prev };
                      delete next.name;
                      return next;
                    })
                  }
                />
                {nameError ? (
                  <p className="text-sm text-red-500">{nameError}</p>
                ) : null}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-medium">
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

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label
                  htmlFor="confirmPassword"
                  className="text-foreground font-medium"
                >
                  Confirm Password <span className="text-red-500">*</span>
                </Label>

                <div className="relative">
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••••"
                    required
                    className={`h-11 rounded-xl border-border bg-muted/40 focus:bg-background pr-11 ${
                      confirmPasswordError
                        ? "border-red-500 focus-visible:border-red-500"
                        : ""
                    }`}
                    onChange={() =>
                      setClientErrors((prev) => {
                        if (!prev.confirmPassword) return prev;
                        const next = { ...prev };
                        delete next.confirmPassword;
                        return next;
                      })
                    }
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {confirmPasswordError ? (
                  <p className="text-sm text-red-500">
                    {confirmPasswordError}
                  </p>
                ) : null}
              </div>

              {/* Submit */}
              <Button
                type="submit"
                className="w-full h-11 rounded-xl font-semibold mt-6"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  "Create Account"
                )}
              </Button>
            </form>

            {/* Login */}
            <p className="mt-6 text-center text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-blue-600 dark:text-blue-400 hover:opacity-80 font-semibold"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
