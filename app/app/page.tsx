"use client"

import { useEffect, useMemo, useState } from "react"
import { useTheme } from "next-themes"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, BarChart3, FolderPlus, LogOut, Rocket, Sparkles, Settings, Sun, Moon, Monitor, Check, BadgeCheckIcon, LogOutIcon, Archive, Ban } from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getChatbotsAction, createChatbotAction } from "@/actions/chatbot.actions"
import { logoutAction } from "@/actions/auth.actions"
import type { ChatbotResponse } from "@/types/chatbot.types"
import { format } from "date-fns"

export default function DashboardPage() {
  const [apps, setApps] = useState<ChatbotResponse[]>([])
  const [profile, setProfile] = useState<{ name: string; email: string } | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [newAppName, setNewAppName] = useState("")
  const { theme, setTheme } = useTheme()
  const router = useRouter()

  async function fetchApps() {
    setIsLoading(true)
    const response = await getChatbotsAction()
    if (response.success) {
      setApps(response.data)
    } else {
      if (response.error?.code === "UNAUTHORIZED") {
        router.push("/login")
        return
      }
    }
    setIsLoading(false)
  }

  useEffect(() => {
    // Data fetch on mount (server action -> client state)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchApps()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    void fetch("/api/auth/me", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((user: { name: string; email: string } | null) => setProfile(user))
      .catch(() => {})
  }, [])

  const handleCreateApp = async () => {
    const trimmedName = newAppName.trim()
    if (!trimmedName) return

    setIsCreating(true)
    const response = await createChatbotAction(trimmedName)
    setIsCreating(false)

    if (response.success) {
      setNewAppName("")
      setIsDialogOpen(false)
      // Redirect to the new chatbot's page
      router.push(`/app/${response.data.id}`)
    } else {
      if (response.error?.code === "UNAUTHORIZED") {
        router.push("/login")
        return
      }
      alert(response.error.message || "Failed to create chatbot")
    }
  }

  const handleAppClick = (id: string) => {
    router.push(`/app/${id}`)
  }

  const stats = useMemo(() => {
    const counts = apps.reduce(
      (acc, app) => {
        const status = app.status?.toLowerCase() ?? "active"
        if (status === "disabled") acc.disabled += 1
        else if (status === "archived" || status === "archive") acc.archived += 1
        else acc.active += 1
        acc.total += 1
        return acc
      },
      { total: 0, active: 0, disabled: 0, archived: 0 }
    )

    return [
      {
        label: "Total Apps",
        value: counts.total,
        icon: Rocket,
        iconWrapClass:
          "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
      },
      {
        label: "Active Apps",
        value: counts.active,
        icon: Rocket,
        iconWrapClass:
          "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400",
      },
      {
        label: "Disabled Apps",
        value: counts.disabled,
        icon: Rocket,
        iconWrapClass:
          "bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400",
      },
      {
        label: "Archived Apps",
        value: counts.archived,
        icon: Rocket,
        iconWrapClass:
          "bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400",
      },
    ]
  }, [apps])

  return (
    <>
      {/* Header - Same style as landing page navbar */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/70 border-b border-border/50">
        <nav className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-lg">
            <Rocket className="h-5 w-5 text-blue-600" strokeWidth={2.25} />
            Apps Dashboard
          </div>

          <div className="flex items-center gap-3">
            {/* <Button asChild variant="ghost" size="sm">
              <button className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Settings
              </button>
            </Button> */}
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Avatar>
                    <AvatarFallback>{profile?.name?.[0]?.toUpperCase() ?? "U"}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-40" align="end">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>{profile?.email ?? "My Account"}</DropdownMenuLabel>
                  <DropdownMenuItem>
                    <BadgeCheckIcon />
                    Account
                    {/* <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut> */}
                  </DropdownMenuItem>
                  {/* <DropdownMenuItem>
                    Settings
                    <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                  </DropdownMenuItem> */}
                </DropdownMenuGroup>
                {/* <DropdownMenuSeparator /> */}
                <DropdownMenuGroup>
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                      <Sun className="mr-2 h-4 w-4 dark:hidden" />
                      <Moon className="mr-2 h-4 w-4 hidden dark:block" />
                      <span>Theme</span>
                    </DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                      <DropdownMenuSubContent>
                        <DropdownMenuItem onClick={() => setTheme("light")}>
                          <Sun className="mr-2 h-4 w-4" />
                          <span>Light</span>
                          {theme === "light" && <Check className="ml-auto h-4 w-4" />}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setTheme("dark")}>
                          <Moon className="mr-2 h-4 w-4" />
                          <span>Dark</span>
                          {theme === "dark" && <Check className="ml-auto h-4 w-4" />}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setTheme("system")}>
                          <Monitor className="mr-2 h-4 w-4" />
                          <span>System</span>
                          {theme === "system" && <Check className="ml-auto h-4 w-4" />}
                        </DropdownMenuItem>
                      </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                  </DropdownMenuSub>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem className="text-red-600" onSelect={() => void logoutAction()}>
                     <LogOutIcon />
                    Log out
                    {/* <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut> */}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="container flex flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <h3 className="text-2xl font-bold">{stat.value}</h3>
                  </div>
                  <div className={`rounded-full p-2 ${stat.iconWrapClass}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <section className="rounded-3xl border border-border/50 bg-card/30 backdrop-blur-xl p-6 shadow-sm">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Your Chatbots</h2>
              <p className="text-sm text-muted-foreground">Manage and monitor your AI assistants.</p>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6">
                  <FolderPlus className="mr-2 h-4 w-4" />
                  Create Chatbot
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Create Chatbot</DialogTitle>
                  <DialogDescription>
                    Give your new chatbot a name to get started.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Chatbot Name</Label>
                    <Input
                      id="name"
                      placeholder="e.g. Customer Support Bot"
                      value={newAppName}
                      onChange={(e) => setNewAppName(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleCreateApp()}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                  <Button 
                    onClick={handleCreateApp} 
                    disabled={!newAppName.trim() || isCreating}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {isCreating ? "Creating..." : "Create Chatbot"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {isLoading ? (
            <div className="flex h-64 items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
            </div>
          ) : apps.length > 0 ? (
            <div className="overflow-hidden rounded-xl border border-border/50">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead className="w-[300px]">Name</TableHead>
                    <TableHead>Created At</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {apps.map((app) => (
                    <TableRow key={app.id} className="group hover:bg-muted/30 transition-colors">
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-3">
                          {(() => {
                            const status = app.status?.toLowerCase() || "active"
                            let iconWrapClass =
                              "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400"

                            if (status === "disabled") {
                              iconWrapClass =
                                "bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400"
                            } else if (status === "archived") {
                              iconWrapClass =
                                "bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400"
                            }

                            return (
                              <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${iconWrapClass}`}>
                                <Rocket className="h-4 w-4" />
                              </div>
                            )
                          })()}
                          {app.name}
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {app.created_at ? format(new Date(app.created_at), "MMM d, yyyy") : "N/A"}
                      </TableCell>
                      <TableCell>
                        {(() => {
                          const status = app.status?.toLowerCase() || "active"
                          let styles = "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-900/20 dark:text-emerald-400"
                          let label = "Active"

                          if (status === "disabled") {
                            styles = "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-900/20 dark:text-amber-400"
                            label = "Disabled"
                          } else if (status === "archived") {
                            styles = "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-900/20 dark:text-red-400"
                            label = "Archived"
                          }

                          return (
                            <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${styles}`}>
                              {label}
                            </span>
                          )
                        })()}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20"
                          onClick={() => handleAppClick(app.id)}
                        >
                          Manage
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-border bg-muted/20 p-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <Rocket className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">No chatbots found</h3>
              <p className="mt-2 text-sm text-muted-foreground">Get started by creating your first AI assistant.</p>
              <Button 
                className="mt-6 bg-blue-600 hover:bg-blue-700" 
                onClick={() => setIsDialogOpen(true)}
              >
                <FolderPlus className="mr-2 h-4 w-4" />
                Create your first app
              </Button>
            </div>
          )}
        </section>
      </main>
    </>
  )
}

