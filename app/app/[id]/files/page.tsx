"use client"

import { useMemo, useRef, useState } from "react"
import {
  Eye,
  FileSpreadsheet,
  FileText,
  FileType2,
  Search,
  Trash2,
  UploadCloud,
} from "lucide-react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const mockFiles = [
  {
    id: 1,
    name: "Product_Documentation.pdf",
    type: "PDF",
    size: "2.4 MB",
    uploadedAt: "22 May 2026",
    status: "Indexed",
  },
  {
    id: 2,
    name: "Customer_FAQ.docx",
    type: "DOCX",
    size: "1.1 MB",
    uploadedAt: "21 May 2026",
    status: "Processing",
  },
  {
    id: 3,
    name: "Pricing_Data.csv",
    type: "CSV",
    size: "850 KB",
    uploadedAt: "20 May 2026",
    status: "Indexed",
  },
]

export default function KnowledgeBaseFilesPage() {
  const [dragActive, setDragActive] = useState(false)
  const [search, setSearch] = useState("")
  const [uploadOpen, setUploadOpen] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const filteredFiles = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return mockFiles
    return mockFiles.filter((f) => f.name.toLowerCase().includes(q))
  }, [search])

  const stats = useMemo(() => {
    const total = mockFiles.length
    const indexed = mockFiles.filter((f) => f.status === "Indexed").length
    const processing = mockFiles.filter((f) => f.status === "Processing").length
    return { total, indexed, processing }
  }, [])

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold tracking-tight">Files</h1>
            {/* <p className="text-sm text-muted-foreground">
              Upload and manage documents used as AI knowledge sources.
            </p> */}
          </div>

          <Dialog
            open={uploadOpen}
            onOpenChange={(next) => {
              setUploadOpen(next)
              if (!next) setSelectedFiles([])
            }}
          >
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 rounded-xl">
                <UploadCloud className="mr-2 h-4 w-4" />
                Upload Files
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle>Upload files</DialogTitle>
                <DialogDescription>
                  Supported formats: PDF, DOCX, TXT, CSV (Max 10 MB each).
                </DialogDescription>
              </DialogHeader>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                onChange={(e) =>
                  setSelectedFiles(Array.from(e.target.files ?? []))
                }
              />

              {/* Upload Section (Modal) */}
              <Card className="overflow-hidden border-border/60 bg-card/60 shadow-sm backdrop-blur">
                <CardContent className="p-6">
                  <div
                    className={`group relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-200 ${
                      dragActive
                        ? "border-primary bg-primary/5"
                        : "border-border/70 hover:border-primary/40 hover:bg-muted/40"
                    }`}
                    onDragEnter={() => setDragActive(true)}
                    onDragLeave={() => setDragActive(false)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault()
                      setDragActive(false)
                      const files = Array.from(e.dataTransfer.files ?? [])
                      if (files.length > 0) setSelectedFiles(files)
                    }}
                  >
                    <div className="rounded-full bg-primary/10 p-4 transition-transform group-hover:scale-105">
                      <UploadCloud className="h-8 w-8 text-primary" />
                    </div>

                    <div className="mt-5 space-y-1">
                      <h3 className="text-base font-semibold">
                        Drag & drop your files here
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Upload documents to train your AI knowledge base
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row">
                      <Button
                        size="sm"
                        className="rounded-xl px-5"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        Choose Files
                      </Button>

                      <p className="text-xs text-muted-foreground">
                        or drop files anywhere in this area
                      </p>
                    </div>

                    {/* Upload Progress Example */}
                    <div className="mt-8 w-full max-w-md space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">
                          Uploading Product_Documentation.pdf
                        </span>
                        <span className="font-medium">72%</span>
                      </div>
                      <Progress value={72} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <DialogFooter>
                <Button variant="outline" onClick={() => setUploadOpen(false)}>
                  Cancel
                </Button>
                <Button
                  className="bg-blue-600 hover:bg-blue-700"
                  disabled={selectedFiles.length === 0}
                  onClick={() => {
                    // TODO: wire to backend upload endpoint
                    setUploadOpen(false)
                  }}
                >
                  Upload
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Top Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="border-border/60 bg-card/60 backdrop-blur">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">Total Files</p>
                <h3 className="mt-1 text-2xl font-bold">{stats.total}</h3>
              </div>

              <div className="rounded-2xl bg-primary/10 p-3">
                <FileText className="h-5 w-5 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-card/60 backdrop-blur">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">Indexed</p>
                <h3 className="mt-1 text-2xl font-bold">{stats.indexed}</h3>
              </div>

              <div className="rounded-2xl bg-emerald-500/10 p-3">
                <FileSpreadsheet className="h-5 w-5 text-emerald-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-card/60 backdrop-blur">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">Processing</p>
                <h3 className="mt-1 text-2xl font-bold">{stats.processing}</h3>
              </div>

              <div className="rounded-2xl bg-amber-500/10 p-3">
                <UploadCloud className="h-5 w-5 text-amber-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-card/60 backdrop-blur">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">Storage Used</p>
                <h3 className="mt-1 text-2xl font-bold">—</h3>
              </div>

              <div className="rounded-2xl bg-blue-500/10 p-3">
                <FileType2 className="h-5 w-5 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Files Table */}
        <Card className="border-border/60 bg-card/60 shadow-sm backdrop-blur">
          <CardHeader className="flex flex-col gap-4 border-b sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-lg">Uploaded Files</CardTitle>
              <CardDescription>Manage uploaded knowledge documents</CardDescription>
            </div>

            <div className="relative w-full sm:w-[280px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search files..."
                className="pl-9"
              />
            </div>
          </CardHeader>

          <CardContent className="p-0">
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto lg:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>File Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Uploaded</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[120px] text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {filteredFiles.map((file) => (
                    <TableRow key={file.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="rounded-xl bg-primary/10 p-2">
                            <FileText className="h-4 w-4 text-primary" />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate font-medium">{file.name}</p>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>{file.type}</TableCell>
                      <TableCell>{file.size}</TableCell>
                      <TableCell>{file.uploadedAt}</TableCell>

                      <TableCell>
                        <Badge
                          variant={file.status === "Indexed" ? "default" : "secondary"}
                          className={
                            file.status === "Indexed" ? "bg-emerald-500 hover:bg-emerald-500" : ""
                          }
                        >
                          {file.status}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center justify-end gap-2">
                          <Button size="icon" variant="ghost" className="h-8 w-8 rounded-lg">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-8 w-8 rounded-lg text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Mobile Cards */}
            <div className="grid gap-4 p-4 lg:hidden">
              {filteredFiles.map((file) => (
                <div key={file.id} className="rounded-2xl border bg-background/50 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="rounded-xl bg-primary/10 p-2 shrink-0">
                        <FileText className="h-4 w-4 text-primary" />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate font-medium">{file.name}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <span>{file.type}</span>
                          <span>•</span>
                          <span>{file.size}</span>
                          <span>•</span>
                          <span>{file.uploadedAt}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end sm:justify-start">
                      <Badge
                        variant={file.status === "Indexed" ? "default" : "secondary"}
                        className={file.status === "Indexed" ? "bg-emerald-500 hover:bg-emerald-500" : ""}
                      >
                        {file.status}
                      </Badge>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:justify-end">
                    <Button size="sm" variant="outline" className="w-full sm:w-auto rounded-xl">
                      <Eye className="mr-2 h-4 w-4" />
                      View
                    </Button>

                    <Button size="sm" variant="destructive" className="w-full sm:w-auto rounded-xl">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
    </div>
  )
}
