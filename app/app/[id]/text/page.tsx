"use client"

import { useState } from "react"
import { TypeIcon, Save } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function KnowledgeBaseTextPage() {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")

  return (
    <div className="flex-1 p-6 lg:p-8 max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Text</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Paste or write text content to add directly to your knowledge base.
        </p>
      </div>

      <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-50 dark:bg-violet-900/20 p-2.5 shrink-0">
              <TypeIcon className="h-5 w-5 text-violet-600 dark:text-violet-400" />
            </div>
            <div>
              <CardTitle className="text-base">Add Text Content</CardTitle>
              <CardDescription>Write or paste text that will be indexed as a knowledge source.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="text-title">Title</Label>
            <Input
              id="text-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Refund Policy"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="text-content">Content</Label>
            <Textarea
              id="text-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste or type your content here…"
              rows={10}
              className="resize-y"
            />
          </div>
          <div className="flex justify-end">
            <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
              <Save className="h-4 w-4" />
              Save to Knowledge Base
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
