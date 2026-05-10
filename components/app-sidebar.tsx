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
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarRail,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  GalleryVerticalEndIcon,
  LayoutDashboardIcon,
  BarChart2Icon,
  BookOpenIcon,
  PaletteIcon,
  BrainIcon,
  Settings2Icon,
  ChevronRightIcon,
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

function KnowledgeBaseMenu({ base }: { base: string }) {
  const pathname = usePathname()
  const kbBase = `${base}/knowledge-base`
  const isAnyKbActive = pathname === kbBase || pathname.startsWith(kbBase + "/")

  const subItems = [
    { href: `${kbBase}/links`, label: "Links", icon: LinkIcon },
    { href: `${kbBase}/files`, label: "Files", icon: FileTextIcon },
    { href: `${kbBase}/text`, label: "Text", icon: TypeIcon },
  ]

  return (
    <SidebarMenuItem>
      <Collapsible defaultOpen={isAnyKbActive} className="group/kb-collapsible">
        <CollapsibleTrigger asChild>
          <SidebarMenuButton
            tooltip="Knowledge Base"
            className={cn(
              "transition-colors duration-150 rounded-md w-full",
              isAnyKbActive
                ? "bg-blue-50 text-blue-700 font-medium dark:bg-blue-900/30 dark:text-blue-400"
                : "hover:bg-muted/60"
            )}
          >
            <BookOpenIcon className={cn("h-4 w-4 shrink-0", isAnyKbActive ? "text-blue-600 dark:text-blue-400" : "")} />
            <span>Knowledge Base</span>
            <ChevronRightIcon className="ml-auto h-4 w-4 transition-transform duration-200 group-data-[state=open]/kb-collapsible:rotate-90" />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {subItems.map((item) => {
              const isSubActive = pathname === item.href || pathname.startsWith(item.href + "/")
              return (
                <SidebarMenuSubItem key={item.href}>
                  <SidebarMenuSubButton
                    asChild
                    className={cn(
                      isSubActive
                        ? "bg-blue-50 text-blue-700 font-medium dark:bg-blue-900/30 dark:text-blue-400 rounded-md"
                        : ""
                    )}
                  >
                    <Link href={item.href}>
                      <item.icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              )
            })}
          </SidebarMenuSub>
        </CollapsibleContent>
      </Collapsible>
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
            {/* <span className="inline-block h-2 w-2 rounded-full bg-blue-400 shrink-0" /> */}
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
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
            Knowledge Base
          </SidebarGroupLabel>
          <SidebarMenu>
            <KnowledgeBaseMenu base={base} />
          </SidebarMenu>
        </SidebarGroup>

        {/* ── Customization ── */}
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
            <span className="inline-block h-2 w-2 rounded-full bg-violet-400 shrink-0" />
            Customization
          </SidebarGroupLabel>
          <SidebarMenu>
            <NavLink href={`${base}/appearance`} icon={PaletteIcon} label="Appearance" />
            <NavLink href={`${base}/persona`} icon={BrainIcon} label="Persona" />
          </SidebarMenu>
        </SidebarGroup>

        {/* ── Advanced ── */}
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
            <span className="inline-block h-2 w-2 rounded-full bg-orange-400 shrink-0" />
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
