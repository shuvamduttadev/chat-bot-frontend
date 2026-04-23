import Link from "next/link";

import Footer from "@/components/site/Footer";
import Navbar from "@/components/site/Navbar";
import { cn } from "@/lib/utils";

export default function AuthShell({
  title,
  subtitle,
  children,
  footerHint,
  footerLinkHref,
  footerLinkText,
  className,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footerHint: string;
  footerLinkHref: string;
  footerLinkText: string;
  className?: string;
}) {
  return (
    <main className={cn("min-h-screen bg-background", className)}>
      <Navbar />

      <section className="container py-10 md:py-16">
        <div className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="hidden lg:block">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-card px-4 py-2 text-sm font-medium shadow-soft">
              Beside • Your digital haven
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-foreground">
              Smarter scheduling for modern teams.
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">
              Keep your calendar, tasks, and collaboration in one place.
            </p>

            <div className="mt-8 rounded-[2.5rem] border border-border/50 bg-gradient-to-b from-secondary/50 to-background p-8 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-2xl border border-border bg-card shadow-soft" />
                <div className="h-11 w-11 rounded-2xl border border-border bg-card shadow-soft" />
                <div className="h-11 w-11 rounded-2xl border border-border bg-card shadow-soft" />
              </div>
              <p className="mt-5 text-sm text-muted-foreground">
                Designed to match the landing page styling (tokens, shadows, and
                rounded geometry).
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-b from-secondary/40 to-background blur-2xl" />
            <div className="rounded-[2rem] border border-border/50 bg-card/90 p-6 shadow-card backdrop-blur-md md:p-8">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  {title}
                </h2>
                <p className="text-sm text-muted-foreground">{subtitle}</p>
              </div>

              <div className="mt-6">{children}</div>

              <p className="mt-6 text-sm text-muted-foreground">
                {footerHint}{" "}
                <Link
                  href={footerLinkHref}
                  className="font-medium text-foreground underline underline-offset-4 hover:opacity-80"
                >
                  {footerLinkText}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

