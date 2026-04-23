"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface App {
  id: string
  name: string
}

export default function AppDashboard() {
  const params = useParams()
  const id = params.id as string
  const [app, setApp] = useState<App | null>(null)

  useEffect(() => {
    const storedApps = localStorage.getItem("apps")
    if (storedApps) {
      const apps: App[] = JSON.parse(storedApps)
      const foundApp = apps.find((a) => a.id === id)
      setApp(foundApp || null)
    }
  }, [id])

  if (!app) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="text-center py-8">
          <p className="text-muted-foreground">App not found.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <h1 className="text-2xl font-bold">{app.name} Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Analytics</CardTitle>
            <CardDescription>View app analytics</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Analytics data for {app.name}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Settings</CardTitle>
            <CardDescription>Configure app settings</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Settings for {app.name}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Users</CardTitle>
            <CardDescription>Manage app users</CardDescription>
          </CardHeader>
          <CardContent>
            <p>User management for {app.name}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}