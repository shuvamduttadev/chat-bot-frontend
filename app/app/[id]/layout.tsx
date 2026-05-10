"use client"

import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { useParams, usePathname } from "next/navigation"

const ROUTE_LABELS: Record<string, string> = {
  "": "Dashboard",
  analytics: "Analytics",
  "knowledge-base": "Knowledge Base",
  links: "Links",
  files: "Files",
  text: "Text",
  appearance: "Appearance",
  personas: "Personas",
  settings: "Settings",
  "api-keys": "API Keys",
}

function DynamicBreadcrumb() {
  const params = useParams()
  const pathname = usePathname()
  const id = params.id as string

  const base = `/app/${id}`
  const rest = pathname.replace(base, "").replace(/^\//, "")
  const segments = rest ? rest.split("/") : []

  const crumbs: { label: string; href: string }[] = []
  let accumulated = base
  for (const seg of segments) {
    accumulated += `/${seg}`
    if (seg === "knowledge-base") continue
    crumbs.push({ label: ROUTE_LABELS[seg] ?? seg, href: accumulated })
  }

  const pageLabel = crumbs.length > 0 ? crumbs[crumbs.length - 1].label : "Dashboard"
  const parentCrumbs = crumbs.slice(0, -1)

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem className="hidden md:block">
          <BreadcrumbLink href="/app">Apps</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="hidden md:block" />

        {parentCrumbs.map((crumb) => (
          <>
            <BreadcrumbItem key={crumb.href} className="hidden md:block">
              <BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator key={`sep-${crumb.href}`} className="hidden md:block" />
          </>
        ))}

        <BreadcrumbItem>
          <BreadcrumbPage>{pageLabel}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border/40">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-vertical:h-4 data-vertical:self-auto"
            />
            <DynamicBreadcrumb />
          </div>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}