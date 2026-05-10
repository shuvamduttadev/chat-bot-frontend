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
  LinkIcon,
  FileTextIcon,
  TypeIcon,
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

function NavLink({
  href,
  icon: Icon,
  label,
  exact = false,
}: {
  href: string
  icon: React.ElementType
  label: string
  exact?: boolean
}) {
  const pathname = usePathname()
  const isActive = exact ? pathname === href : pathname === href || pathname.startsWith(href + "/")

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        tooltip={label}
        className={cn(
          "transition-colors duration-150 rounded-md",
          isActive
            ? "bg-blue-50 text-blue-700 font-medium dark:bg-blue-900/30 dark:text-blue-400"
            : "hover:bg-muted/60"
        )}
      >
        <Link href={href}>
          <Icon className={cn("h-4 w-4 shrink-0", isActive ? "text-blue-600 dark:text-blue-400" : "")} />
          <span>{label}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}


export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const params = useParams()
  const id = params.id as string
  const base = `/app/${id}`

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>

      <SidebarContent>
        {/* ── Platform ── */}
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
            <LayoutDashboardIcon className="h-1 w-1 shrink-0 text-blue-400" />
            Platform
          </SidebarGroupLabel>
          <SidebarMenu>
            <NavLink href={base} icon={LayoutDashboardIcon} label="Dashboard" exact />
            <NavLink href={`${base}/analytics`} icon={BarChart2Icon} label="Analytics" />
          </SidebarMenu>
        </SidebarGroup>

        {/* ── Knowledge Base ── */}
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
            <BookOpenIcon className="h-1 w-1 shrink-0 text-emerald-400" />
            Knowledge Base
          </SidebarGroupLabel>
          <SidebarMenu>
            <NavLink href={`${base}/knowledge-base/links`} icon={LinkIcon} label="Links" />
            <NavLink href={`${base}/knowledge-base/files`} icon={FileTextIcon} label="Files" />
            <NavLink href={`${base}/knowledge-base/text`} icon={TypeIcon} label="Text" />
          </SidebarMenu>
        </SidebarGroup>

        {/* ── Customization ── */}
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
            <PaletteIcon className="h-1 w-1 shrink-0 text-violet-400" />
            Customization
          </SidebarGroupLabel>
          <SidebarMenu>
            <NavLink href={`${base}/appearance`} icon={PaletteIcon} label="Appearance" />
            <NavLink href={`${base}/personas`} icon={BrainIcon} label="Personas" />
          </SidebarMenu>
        </SidebarGroup>

        {/* ── Advanced ── */}
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
            <Settings2Icon className="h-1 w-1 shrink-0 text-orange-400" />
            Advanced
          </SidebarGroupLabel>
          <SidebarMenu>
            <NavLink href={`${base}/settings`} icon={Settings2Icon} label="Settings" />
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
