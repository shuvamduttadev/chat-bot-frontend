"use client"

import { useEffect, useMemo, useState } from "react"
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
  AvatarImage,
} from "@/components/ui/avatar"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, BarChart3, FolderPlus, LogOut, Rocket, Sparkles, Settings } from "lucide-react"
import { useUser, useClerk } from "@clerk/nextjs"

interface AppItem {
  id: string
  name: string
}

export default function DashboardPage() {
  const [apps, setApps] = useState<AppItem[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newAppName, setNewAppName] = useState("")
  const router = useRouter()
  const { user } = useUser()
  const { signOut } = useClerk()

  const createApp = () => {
    const trimmedName = newAppName.trim()
    if (!trimmedName) {
      return
    }

    const app: AppItem = {
      id: Date.now().toString(),
      name: trimmedName,
    }

    const nextApps = [app, ...apps]
    setApps(nextApps)
    localStorage.setItem("apps", JSON.stringify(nextApps))
    setNewAppName("")
    setIsDialogOpen(false)
    router.push(`/app/${app.id}`)
  }

  const handleAppClick = (id: string) => {
    router.push(`/app/${id}`)
  }

  const stats = useMemo(
    () => [
      { label: "Total apps", value: apps.length, icon: FolderPlus },
      { label: "Active apps", value: apps.length, icon: Rocket },
      { label: "Live metrics", value: "—", icon: BarChart3 },
      { label: "New ideas", value: "—", icon: Sparkles },
    ],
    [apps.length]
  )

  return (
    <>
      {/* Header - Same style as landing page navbar */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/70 border-b border-border/50">
        <nav className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-lg">
            <Rocket className="h-5 w-5" strokeWidth={2.25} />
            Apps Dashboard
          </div>

          <div className="flex items-center gap-3">
            <Button asChild variant="ghost" size="sm">
              <button className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Settings
              </button>
            </Button>
            {/* <Button
              variant="ghost"
              size="sm"
              onClick={() => signOut()}
              className="flex items-center gap-2"
              asChild
            >
              <LogOut className="h-4 w-4" />
              Sign out
           
            </Button> */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
                    <AvatarFallback>LR</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-40" align="end">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuItem>
                    Profile
                    <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    Billing
                    <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    Settings
                    <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>Team</DropdownMenuItem>
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                      <DropdownMenuSubContent>
                        <DropdownMenuItem>Email</DropdownMenuItem>
                        <DropdownMenuItem>Message</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>More...</DropdownMenuItem>
                      </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                  </DropdownMenuSub>
                  <DropdownMenuItem>
                    New Team
                    <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>GitHub</DropdownMenuItem>
                  <DropdownMenuItem>Support</DropdownMenuItem>
                  <DropdownMenuItem disabled>API</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    Log out
                    <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="container flex flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <section className="rounded-3xl bg-white p-6">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Your apps</h2>
              <p className="text-sm text-slate-500">Tap an app to open its dashboard.</p>
            </div>
            <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 sm:flex">
              <BarChart3 className="h-4 w-4 text-slate-500" />
              <span className="text-sm text-slate-600">Organize apps faster</span>
            </div>
          </div>

          {apps.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {apps.map((app) => (
                <Card
                  key={app.id}
                  className="cursor-pointer border-slate-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                  onClick={() => handleAppClick(app.id)}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white">
                        <Rocket className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{app.name}</CardTitle>
                        <CardDescription>Click to open dashboard</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm text-slate-500">ID: {app.id.slice(-6)}</span>
                      <Button variant="outline" size="sm">
                        Open <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center text-slate-600">
              <p className="text-lg font-medium">No apps yet</p>
              <p className="mt-2 text-sm text-slate-500">Create your first app to launch a dashboard.</p>
              <Button className="mt-6" onClick={() => setIsDialogOpen(true)}>
                <FolderPlus className="mr-2 h-4 w-4" />
                Create an app
              </Button>
            </div>
          )}
        </section>
      </main>
    </>
  )
}
