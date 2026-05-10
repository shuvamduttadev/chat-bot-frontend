"use client";

import { Button } from "@/components/ui/button";
import { Users, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";

const links = ["Pricing", "Blog", "Download", "Customers", "Contact"];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/70 border-b border-border/50">
        <nav className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
            <Users className="h-5 w-5" strokeWidth={2.25} />
            Beside
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {l}
              </a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Button asChild variant="ghost" size="sm" className="rounded-full">
              <Link href="/login">Log in</Link>
            </Button>
            <Button asChild size="sm" className="rounded-full">
              <Link href="/signup">Sign up</Link>
            </Button>
          </div>
          <div className="md:hidden flex items-center gap-3">
            <Button asChild size="sm" className="rounded-full px-4 h-9">
              <Link href="/signup">Try for Free</Link>
            </Button>
            {!open && (
              <button onClick={() => setOpen(true)} aria-label="Open menu" className="p-1">
                <Menu className="h-6 w-6" />
              </button>
            )}
            {open && (
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-1">
                <X className="h-6 w-6" />
              </button>
            )}
          </div>
        </nav>
      </header>

      {/* ✅ Portal renders directly into document.body, fully escaping
           the header's stacking context so fixed positioning works correctly */}
      {open && createPortal(
        <div
          className="fixed inset-0 z-[9999] bg-white/80 backdrop-blur-xl"
          style={{ WebkitBackdropFilter: "blur(24px)" }} // ✅ Safari fix
        >
          {/* Navbar row */}
          <div className="h-16 border-b border-border/50 flex items-center px-4">
            <div className="w-full flex items-center justify-between">
              <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2 font-semibold text-lg">
                <Users className="h-5 w-5" strokeWidth={2.25} />
                Beside
              </Link>
              <div className="flex items-center gap-3">
                <Button asChild size="sm" className="rounded-full px-4 h-9">
                  <Link href="/signup" onClick={() => setOpen(false)}>
                    Try for Free
                  </Link>
                </Button>
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-1">
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
          </div>

          {/* Nav links */}
          <div className="px-6 pt-10 pb-12">
            <nav className="flex flex-col gap-8">
              {links.map((l) => (
                <a
                  key={l}
                  href={`#${l.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="text-4xl font-semibold tracking-tight text-foreground"
                >
                  {l}
                </a>
              ))}
            </nav>

            <div className="mt-10 flex items-center gap-3">
              <Button asChild variant="outline" className="rounded-full border-border/60">
                <Link href="/login" onClick={() => setOpen(false)}>
                  Log in
                </Link>
              </Button>
              <Button asChild className="rounded-full">
                <Link href="/signup" onClick={() => setOpen(false)}>
                  Sign up
                </Link>
              </Button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

export default Navbar;
