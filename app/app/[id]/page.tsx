"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { toast } from "sonner"
import { getChatbotAction } from "@/actions/chatbot.actions"
import type { ChatbotResponse } from "@/types/chatbot.types"
import { 
  MessageSquare, 
  Users, 
  Activity, 
  Clock, 
  ChevronRight,
  AlertTriangle,
  // MoreHorizontal
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AppDashboard() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const [app, setApp] = useState<ChatbotResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadApp() {
      setIsLoading(true)
      const response = await getChatbotAction(id)
      if (response.success) {
        setApp(response.data)
      } else {
        if (response.error?.code === "UNAUTHORIZED") {
          toast.error("Session expired. Redirecting to login...")
          router.push("/login")
          return
        }
      }
      setIsLoading(false)
    }
    loadApp()
  }, [id, router])

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center h-[calc(100vh-64px)]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>
    )
  }

  if (!app) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 dark:bg-red-900/20">
            <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Chatbot not found</h2>
            <p className="text-muted-foreground">{`The chatbot you are looking for does not exist or you don't have access.`}</p>
          </div>
        </div>
      </div>
    )
  }

  const recentChats = [
    { id: "1", user: "John Doe", lastMessage: "How do I reset my password?", time: "2 mins ago", status: "Active" },
    { id: "2", user: "Alice Smith", lastMessage: "What are your pricing plans?", time: "15 mins ago", status: "Completed" },
    { id: "3", user: "Bob Wilson", lastMessage: "I need help with my order.", time: "1 hour ago", status: "Active" },
    { id: "4", user: "Sarah Connor", lastMessage: "Can you help me with a return?", time: "3 hours ago", status: "Completed" },
  ]

  const stats = [
    { label: "Total Chats", value: "1,284", icon: MessageSquare, trend: "+12%" },
    { label: "Unique Users", value: "856", icon: Users, trend: "+5%" },
    { label: "Avg. Response Time", value: "1.2s", icon: Clock, trend: "-0.4s" },
    { label: "Active Sessions", value: "24", icon: Activity, trend: "+3" },
  ]

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 lg:p-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">{app.name}</h1>
        <p className="text-muted-foreground">{`Monitor and manage your chatbot's performance and interactions.`}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                  <stat.icon className="h-5 w-5" />
                </div>
                <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400">
                  {stat.trend}
                </Badge>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <h3 className="text-2xl font-bold">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Sections */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Chats Table */}
        <Card className="lg:col-span-2 border-border/50 bg-card/30 backdrop-blur-xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Recent Chats</CardTitle>
              <CardDescription>Latest conversations with your chatbot.</CardDescription>
            </div>
            <Button variant="outline" size="sm">View all</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {recentChats.map((chat) => (
                <div 
                  key={chat.id} 
                  className="group flex items-center justify-between rounded-xl p-3 hover:bg-muted/50 transition-all cursor-pointer border border-transparent hover:border-border/50"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 font-semibold">
                      {chat.user.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-medium text-sm">{chat.user}</span>
                      <span className="text-xs text-muted-foreground line-clamp-1">{chat.lastMessage}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="hidden sm:flex flex-col items-end">
                      <span className="text-xs font-medium">{chat.time}</span>
                      <span className={`text-[10px] ${chat.status === 'Active' ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {chat.status}
                      </span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-blue-600 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chatbot Config Card */}
        <Card className="border-border/50 bg-card/30 backdrop-blur-xl">
          <CardHeader>
            <CardTitle>Quick Config</CardTitle>
            <CardDescription>Manage your chatbot settings.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-border/50 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Model</span>
                <Badge variant="outline">GPT-4o</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Knowledge Base</span>
                <span className="text-xs text-muted-foreground">12 Documents</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Last Training</span>
                <span className="text-xs text-muted-foreground">2 days ago</span>
              </div>
            </div>
            
            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              Go to Playground
            </Button>
            <Button variant="outline" className="w-full">
              Embed Chatbot
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
