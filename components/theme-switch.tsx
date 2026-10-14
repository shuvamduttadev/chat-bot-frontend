"use client"

import { useSyncExternalStore } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

const subscribe = () => () => {}

export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(subscribe, () => true, () => false)
  const activeTheme = mounted ? resolvedTheme : undefined

  return (
    <div className="inline-flex items-center rounded-full border border-border bg-card p-1" role="group" aria-label="Color theme">
      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-label="Use light mode"
        aria-pressed={activeTheme === "light"}
        className={cn(
          "flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          activeTheme === "light" && "bg-foreground text-background hover:text-background"
        )}
      >
        <Sun className="size-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-label="Use dark mode"
        aria-pressed={activeTheme === "dark"}
        className={cn(
          "flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          activeTheme === "dark" && "bg-foreground text-background hover:text-background"
        )}
      >
        <Moon className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}
