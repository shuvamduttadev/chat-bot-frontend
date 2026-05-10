"use client"

import { FileTextIcon, UploadIcon } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function KnowledgeBaseFilesPage() {
  return (
    <div className="flex-1 p-6 lg:p-8 max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Files</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Upload documents to use as knowledge sources.
        </p>
      </div>

      <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-900/20 p-2.5 shrink-0">
              <FileTextIcon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <CardTitle className="text-base">Upload Files</CardTitle>
              <CardDescription>Upload PDF, DOCX, TXT, or CSV files to index as knowledge.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-border/60 bg-muted/20 py-12 px-6 text-center cursor-pointer hover:bg-muted/40 transition-colors">
            <div className="rounded-full bg-muted p-4">
              <UploadIcon className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium">Drag and drop files here</p>
              <p className="text-xs text-muted-foreground mt-1">Supports PDF, DOCX, TXT, CSV — up to 10 MB each</p>
            </div>
            <Button variant="outline" size="sm">Browse Files</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
