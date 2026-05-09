"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { getChatbotAction } from "@/actions/chatbot.actions"
import type { ChatbotResponse } from "@/types/chatbot.types"
import { 
  Settings, 
  User, 
  Palette, 
  Key, 
  Bell, 
  Shield,
  Save,
  Trash2
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SettingsPage() {
  const params = useParams()
  const id = params.id as string
  const [app, setApp] = useState<ChatbotResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadApp() {
      setIsLoading(true)
      const response = await getChatbotAction(id)
      if (response.success) {
        setApp(response.data)
      }
      setIsLoading(false)
    }
    loadApp()
  }, [id])

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center h-[calc(100vh-64px)]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 lg:p-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your chatbot's configuration, personality, and API access.</p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="bg-muted/50 p-1 mb-6">
          <TabsTrigger value="general" className="gap-2">
            <User className="h-4 w-4" />
            General
          </TabsTrigger>
          <TabsTrigger value="appearance" className="gap-2">
            <Palette className="h-4 w-4" />
            Appearance
          </TabsTrigger>
          <TabsTrigger value="api" className="gap-2">
            <Key className="h-4 w-4" />
            API Keys
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card className="border-border/50 bg-card/30 backdrop-blur-xl">
            <CardHeader>
              <CardTitle>Chatbot Profile</CardTitle>
              <CardDescription>Update your chatbot's basic information and persona.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-2">
                <Label htmlFor="name">Chatbot Name</Label>
                <Input id="name" defaultValue={app?.name} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="persona">System Instructions (Persona)</Label>
                <Textarea 
                  id="persona" 
                  placeholder="You are a helpful assistant that..." 
                  className="min-h-[150px]"
                  defaultValue="You are a professional customer support assistant. You are helpful, polite, and aim to solve user queries using the provided knowledge base."
                />
              </div>
              <div className="flex justify-end">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-red-100 bg-red-50/30 dark:bg-red-900/10 dark:border-red-900/20">
            <CardHeader>
              <CardTitle className="text-red-600">Danger Zone</CardTitle>
              <CardDescription>Permanently delete this chatbot and all its data.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="destructive" className="gap-2">
                <Trash2 className="h-4 w-4" />
                Delete Chatbot
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-6">
          <Card className="border-border/50 bg-card/30 backdrop-blur-xl">
            <CardHeader>
              <CardTitle>Chat Interface</CardTitle>
              <CardDescription>Customize how your chatbot looks to your users.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label>Primary Color</Label>
                  <div className="flex gap-2">
                    {['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'].map((color) => (
                      <div 
                        key={color} 
                        className={`h-8 w-8 rounded-full cursor-pointer border-2 ${color === '#3b82f6' ? 'border-blue-600' : 'border-transparent'}`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="welcome">Welcome Message</Label>
                  <Input id="welcome" defaultValue="Hello! How can I help you today?" />
                </div>
              </div>
              <div className="flex justify-end">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api" className="space-y-6">
          <Card className="border-border/50 bg-card/30 backdrop-blur-xl">
            <CardHeader>
              <CardTitle>API Access</CardTitle>
              <CardDescription>Use these keys to integrate the chatbot into your own application.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label>Public Key</Label>
                <div className="flex gap-2">
                  <Input readOnly value={`pk_${id.slice(0, 16)}...`} className="font-mono bg-muted/50" />
                  <Button variant="outline">Copy</Button>
                </div>
              </div>
              <div className="grid gap-2 pt-2">
                <Label>Secret Key</Label>
                <div className="flex gap-2">
                  <Input type="password" readOnly value="••••••••••••••••••••••••••••••" className="font-mono bg-muted/50" />
                  <Button variant="outline">Reveal</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
