"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { toast } from "sonner"
import { getChatbotAction } from "@/actions/chatbot.actions"
import type { ChatbotResponse } from "@/types/chatbot.types"
import { 
  FileText, 
  Plus, 
  Upload, 
  Link as LinkIcon, 
  Search,
  Database,
  Trash2,
  FileUp
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export default function KnowledgeBasePage() {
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

  const documents = [
    { id: "1", name: "Product_Manual_v2.pdf", size: "2.4 MB", type: "PDF", status: "Indexed", date: "Oct 12, 2023" },
    { id: "2", name: "Company_Policies.docx", size: "1.1 MB", type: "DOCX", status: "Indexed", date: "Oct 10, 2023" },
    { id: "3", name: "FAQ_Sheet.txt", size: "45 KB", type: "TXT", status: "Processing", date: "Just now" },
  ]

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 lg:p-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Knowledge Base</h1>
          <p className="text-muted-foreground">Upload and manage documents your chatbot uses for context.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <LinkIcon className="mr-2 h-4 w-4" />
            Add URL
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="mr-2 h-4 w-4" />
            Add Data
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2 border-border/50 bg-card/30 backdrop-blur-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Sources</CardTitle>
                <CardDescription>Documents and data sources linked to this chatbot.</CardDescription>
              </div>
              <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search documents..." className="pl-9 h-9" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {documents.map((doc) => (
                <div 
                  key={doc.id} 
                  className="flex items-center justify-between p-4 rounded-xl border border-border/50 hover:bg-muted/30 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{doc.name}</span>
                      <span className="text-xs text-muted-foreground">{doc.size} • {doc.type} • {doc.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={doc.status === 'Indexed' ? 'secondary' : 'outline'} className={doc.status === 'Indexed' ? 'bg-emerald-50 text-emerald-700' : ''}>
                      {doc.status}
                    </Badge>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground group-hover:text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-border/50 bg-card/30 backdrop-blur-xl">
            <CardHeader>
              <CardTitle>Storage</CardTitle>
              <CardDescription>Knowledge base usage stats.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Usage</span>
                  <span className="font-medium">3.5 MB / 100 MB</span>
                </div>
                <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-blue-600 w-[3.5%]"></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Documents</p>
                  <p className="text-lg font-bold">12</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Total Chunks</p>
                  <p className="text-lg font-bold">452</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-blue-600 text-white">
            <CardHeader>
              <CardTitle className="text-lg">Need more power?</CardTitle>
              <CardDescription className="text-blue-100">Connect to external databases or cloud storage.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="secondary" className="w-full">
                <Database className="mr-2 h-4 w-4" />
                Integrations
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
