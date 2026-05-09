"use client"

import * as React from "react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { GalleryVerticalEndIcon, AudioLinesIcon, TerminalIcon, TerminalSquareIcon, BotIcon, BookOpenIcon, Settings2Icon, FrameIcon, PieChartIcon, MapIcon } from "lucide-react"

import { useParams } from "next/navigation"

// This is sample data.
const data = {
  user: {
    name: "User",
    email: "user@example.com",
    avatar: "https://github.com/shadcn.png",
  },
  teams: [
    {
      name: "Chatbot AI",
      logo: (
        <GalleryVerticalEndIcon />
      ),
      plan: "Pro",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/app/",
      icon: (
        <TerminalSquareIcon />
      ),
      isActive: true,
      items: [
        {
          title: "Overview",
          url: "",
        },
        {
          title: "Analytics",
          url: "/analytics",
        },
      ],
    },
    {
      title: "Knowledge Base",
      url: "/app/",
      icon: (
        <BookOpenIcon />
      ),
      items: [
        {
          title: "Sources",
          url: "/knowledge-base",
        },
        {
          title: "Documents",
          url: "/knowledge-base/documents",
        },
      ],
    },
    {
      title: "Settings",
      url: "/app/",
      icon: (
        <Settings2Icon />
      ),
      items: [
        {
          title: "General",
          url: "/settings",
        },
        {
          title: "Appearance",
          url: "/settings/appearance",
        },
        {
          title: "API Keys",
          url: "/settings/api-keys",
        },
      ],
    },
  ],
  projects: [],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const params = useParams()
  const id = params.id as string

  // Update URLs with the current chatbot ID
  const navMainWithId = data.navMain.map((item) => ({
    ...item,
    url: `/app/${id}${item.url === "/app/" ? "" : item.url}`,
    items: item.items?.map((subItem) => ({
      ...subItem,
      url: `/app/${id}${subItem.url}`,
    })),
  }))

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navMainWithId} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

