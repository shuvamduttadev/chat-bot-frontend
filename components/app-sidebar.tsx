"use client"

import * as React from "react"
import Link from "next/link"
import { useParams, usePathname } from "next/navigation"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarRail,
} from "@/components/ui/sidebar"
import {
  GalleryVerticalEndIcon,
  LayoutDashboardIcon,
  BarChart2Icon,
  BookOpenIcon,
  PaletteIcon,
  BrainIcon,
  Settings2Icon,
} from "lucide-react"
import { cn } from "@/lib/utils"

const data = {
  user: {
    name: "User",
    email: "user@example.com",
    avatar: "https://github.com/shadcn.png",
  },
  teams: [
    {
      name: "Chatbot AI",
      logo: <GalleryVerticalEndIcon />,
      plan: "Pro",
    },
  ],
}

const navItems = [
  { title: "Dashboard", href: "", icon: LayoutDashboardIcon, exact: true },
  { title: "Analytics", href: "/analytics", icon: BarChart2Icon },
  { title: "Knowledge Base", href: "/knowledge-base", icon: BookOpenIcon },
  { title: "Appearance", href: "/settings/appearance", icon: PaletteIcon },
  { title: "Persona", href: "/settings/persona", icon: BrainIcon },
  { title: "Settings", href: "/settings", icon: Settings2Icon, exact: true },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const params = useParams()
  const id = params.id as string
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarMenu>
            {navItems.map((item) => {
              const fullHref = item.href === "" ? `/app/${id}` : `/app/${id}${item.href}`
              const isActive = item.exact
                ? pathname === fullHref
                : pathname === fullHref || pathname.startsWith(fullHref + "/")

              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.title}
                    className={cn(
                      "transition-colors duration-150",
                      isActive
                        ? "bg-blue-50 text-blue-700 font-medium dark:bg-blue-900/30 dark:text-blue-400"
                        : "hover:bg-muted/60"
                    )}
                  >
                    <Link href={fullHref}>
                      <item.icon className={cn("h-4 w-4", isActive ? "text-blue-600 dark:text-blue-400" : "")} />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
