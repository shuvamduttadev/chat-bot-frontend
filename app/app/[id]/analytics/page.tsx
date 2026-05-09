"use client"
import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { BarChart, LineChart, PieChart, Activity } from "lucide-react"

export default function AnalyticsPage() {
  const params = useParams()
  return (
    <div className="flex flex-1 flex-col gap-6 p-6 lg:p-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">Deep dive into your chatbot's usage patterns and effectiveness.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-border/50 bg-card/30 backdrop-blur-xl">
          <CardHeader>
            <CardTitle>Chat Volume</CardTitle>
            <CardDescription>Daily conversations over the last 30 days.</CardDescription>
          </CardHeader>
          <CardContent className="h-64 flex items-center justify-center border-t border-border/50">
            <LineChart className="h-32 w-32 text-blue-500 opacity-50" />
            <span className="text-sm text-muted-foreground ml-4">Chart coming soon...</span>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/30 backdrop-blur-xl">
          <CardHeader>
            <CardTitle>User Satisfaction</CardTitle>
            <CardDescription>Based on post-chat feedback surveys.</CardDescription>
          </CardHeader>
          <CardContent className="h-64 flex items-center justify-center border-t border-border/50">
            <PieChart className="h-32 w-32 text-emerald-500 opacity-50" />
            <span className="text-sm text-muted-foreground ml-4">Chart coming soon...</span>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
