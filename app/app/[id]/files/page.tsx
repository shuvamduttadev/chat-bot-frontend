"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import {
  FileSpreadsheet,
  FileText,
  RefreshCw,
  Search,
  Trash2,
  UploadCloud,
} from "lucide-react"
import { useParams } from "next/navigation"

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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { toast } from "@/components/ui/sonner"
import {
  deleteChatbotFileAction,
  getChatbotFilesAction,
  uploadChatbotFilesAction,
} from "@/actions/file.actions"
import { ALLOWED_EXTS, type ChatbotFileResponse } from "@/types/file.types"

function extFromName(name: string): string {
  const idx = name.lastIndexOf(".")
  return idx >= 0 ? name.slice(idx + 1).toLowerCase() : ""
}

function fileName(f: ChatbotFileResponse): string {
  return f.original_file_name || f.name || f.filename || f.file_name || "Untitled"
}

function fileExt(f: ChatbotFileResponse): string {
  const fromFields = f.extension || f.ext || f.file_type || f.type
  if (typeof fromFields === "string" && fromFields.trim()) return fromFields.trim().toUpperCase()
  return extFromName(fileName(f)).toUpperCase() || "—"
}

function fileBytes(f: ChatbotFileResponse): number | null {
  const v = f.size_bytes ?? f.bytes ?? f.size
  return typeof v === "number" && Number.isFinite(v) ? v : null
}

function formatBytes(bytes: number | null): string {
  if (bytes === null) return "—"
  const units = ["B", "KB", "MB", "GB", "TB"]
  let value = bytes
  let idx = 0
  while (value >= 1024 && idx < units.length - 1) {
    value /= 1024
    idx++
  }
  const digits = idx === 0 ? 0 : idx === 1 ? 0 : 1
  return `${value.toFixed(digits)} ${units[idx]}`
}

function fileDate(f: ChatbotFileResponse): string {
  const raw = f.uploaded_at || f.created_at || f.updated_at
  if (!raw) return "—"
  const d = new Date(raw)
  if (Number.isNaN(d.getTime())) return raw
  return new Intl.DateTimeFormat(undefined, { day: "2-digit", month: "short", year: "numeric" }).format(d)
}

function fileStatus(f: ChatbotFileResponse): string {
  return (f.status as string) || "—"
}

function isCompletedStatus(status: string): boolean {
  const s = status.toLowerCase()
  return s.includes("indexed") || s.includes("completed") || s.includes("success")
}

function isProcessingStatus(status: string): boolean {
  const s = status.toLowerCase()
  return s.includes("processing") || s.includes("indexing") || s.includes("queued") || s.includes("running")
}

function isQueuedStatus(status: string): boolean {
  const s = status.toLowerCase()
  return s.includes("queued") || s.includes("pending") || s.includes("waiting")
}

function isFailedStatus(status: string): boolean {
  const s = status.toLowerCase()
  return s.includes("failed") || s.includes("error")
}

function statusBadgeClass(status: string): string {
  if (isCompletedStatus(status)) return "bg-emerald-200 text-emerald-900 hover:bg-emerald-200"
  if (isFailedStatus(status)) return "bg-red-500 text-white hover:bg-red-500"
  if (isQueuedStatus(status)) return "bg-blue-500 text-white hover:bg-blue-500"
  if (isProcessingStatus(status)) return "bg-blue-500 text-white hover:bg-blue-500"
  return ""
}

export default function KnowledgeBaseFilesPage() {
  const params = useParams()
  const chatbotId = params.id as string
  const [dragActive, setDragActive] = useState(false)
  const [search, setSearch] = useState("")
  const [uploadOpen, setUploadOpen] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const [files, setFiles] = useState<ChatbotFileResponse[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  async function loadFiles(opts?: { silent?: boolean }) {
    const silent = opts?.silent ?? false
    if (!silent) setIsLoading(true)
    setIsRefreshing(silent)

    const res = await getChatbotFilesAction(chatbotId)
    if (res.success) {
      setFiles(res.data ?? [])
    } else {
      toast.error(res.error?.message || "Failed to fetch files")
    }
    setIsLoading(false)
    setIsRefreshing(false)
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadFiles()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatbotId])

  const filteredFiles = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return files
    return files.filter((f) => fileName(f).toLowerCase().includes(q))
  }, [files, search])

  const stats = useMemo(() => {
    const total = files.length
    const completed = files.filter((f) => isCompletedStatus(fileStatus(f))).length
    const processing = files.filter((f) => isProcessingStatus(fileStatus(f)) && !isQueuedStatus(fileStatus(f))).length
    const queued = files.filter((f) => isQueuedStatus(fileStatus(f))).length
    return { total, completed, processing, queued }
  }, [files])

  function setSelectedWithValidation(next: File[]) {
    const rejected: string[] = []
    const accepted: File[] = []
    const allowedExts: readonly string[] = ALLOWED_EXTS
    for (const f of next) {
      const ext = extFromName(f.name)
      if (!allowedExts.includes(ext)) {
        rejected.push(f.name)
      } else {
        accepted.push(f)
      }
    }

    if (rejected.length > 0) {
      toast.error(`Unsupported file type(s): ${rejected.join(", ")}. Allowed: ${ALLOWED_EXTS.join(", ")}`)
    }
    setSelectedFiles(accepted)
  }

  async function handleUpload() {
    if (selectedFiles.length === 0 || isUploading) return
    setIsUploading(true)

    const form = new FormData()
    for (const f of selectedFiles) form.append("files", f)

    const res = await uploadChatbotFilesAction(chatbotId, form)
    if (res.success) {
      toast.success("Upload started")
      setUploadOpen(false)
      setSelectedFiles([])
      await loadFiles({ silent: true })
    } else {
      toast.error(res.error?.message || "Upload failed")
    }
    setIsUploading(false)
  }

  async function handleDelete(file: ChatbotFileResponse) {
    const fileId = file.id
    if (!fileId) {
      toast.error("Missing file id")
      return
    }
    if (deletingId) return

    const ok = window.confirm(`Delete "${fileName(file)}"?`)
    if (!ok) return

    setDeletingId(fileId)
    const res = await deleteChatbotFileAction(chatbotId, fileId)
    if (res.success) {
      toast.success("File deleted")
      await loadFiles({ silent: true })
    } else {
      toast.error(res.error?.message || "Failed to delete file")
    }
    setDeletingId(null)
  }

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
                  Supported formats: PDF, DOC, DOCX, TXT.
                </DialogDescription>
              </DialogHeader>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept={ALLOWED_EXTS.map((e) => `.${e}`).join(",")}
                className="hidden"
                onChange={(e) =>
                  setSelectedWithValidation(Array.from(e.target.files ?? []))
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
                      if (files.length > 0) setSelectedWithValidation(files)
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

                    {selectedFiles.length > 0 ? (
                      <div className="mt-6 w-full max-w-md space-y-2">
                        <p className="text-xs text-muted-foreground">
                          Selected ({selectedFiles.length}): {selectedFiles.map((f) => f.name).join(", ")}
                        </p>
                      </div>
                    ) : null}
                  </div>
                </CardContent>
              </Card>

              <DialogFooter>
                <Button variant="outline" onClick={() => setUploadOpen(false)}>
                  Cancel
                </Button>
                <Button
                  className="bg-blue-600 hover:bg-blue-700"
                  disabled={selectedFiles.length === 0 || isUploading}
                  onClick={handleUpload}
                >
                  {isUploading ? "Uploading..." : "Upload"}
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
                <p className="text-sm text-muted-foreground">Completed</p>
                <h3 className="mt-1 text-2xl font-bold">{stats.completed}</h3>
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
                <p className="text-sm text-muted-foreground">Queued</p>
                <h3 className="mt-1 text-2xl font-bold">{stats.queued}</h3>
              </div>

              <div className="rounded-2xl bg-blue-500/10 p-3">
                <RefreshCw className="h-5 w-5 text-blue-500" />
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

            <div className="flex w-full gap-2 sm:w-auto sm:items-center">
              <div className="relative w-full sm:w-[280px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search files..."
                  className="pl-9"
                />
              </div>

              <Button
                variant="outline"
                size="icon"
                className="shrink-0"
                disabled={isRefreshing || isLoading}
                onClick={() => loadFiles({ silent: true })}
                title="Refresh"
              >
                <RefreshCw className={isRefreshing ? "h-4 w-4 animate-spin" : "h-4 w-4"} />
              </Button>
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
                  {isLoading ? (
                    <TableRow>
                      <TableCell colSpan={6} className="py-10 text-center text-sm text-muted-foreground">
                        Loading files...
                      </TableCell>
                    </TableRow>
                  ) : filteredFiles.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="py-10 text-center text-sm text-muted-foreground">
                        No files found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredFiles.map((file, idx) => (
                    <TableRow key={file.id ?? `${fileName(file)}-${idx}`}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="rounded-xl bg-primary/10 p-2">
                            <FileText className="h-4 w-4 text-primary" />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate font-medium">{fileName(file)}</p>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>{fileExt(file)}</TableCell>
                      <TableCell>{formatBytes(fileBytes(file))}</TableCell>
                      <TableCell>{fileDate(file)}</TableCell>

                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={statusBadgeClass(fileStatus(file))}
                        >
                          {fileStatus(file)}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-8 w-8 rounded-lg text-destructive hover:text-destructive"
                            disabled={!!deletingId}
                            onClick={() => handleDelete(file)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Mobile Cards */}
            <div className="grid gap-4 p-4 lg:hidden">
              {isLoading ? (
                <div className="rounded-2xl border bg-background/50 p-4 text-center text-sm text-muted-foreground">
                  Loading files...
                </div>
              ) : filteredFiles.length === 0 ? (
                <div className="rounded-2xl border bg-background/50 p-4 text-center text-sm text-muted-foreground">
                  No files found.
                </div>
              ) : (
              filteredFiles.map((file, idx) => (
                <div key={file.id ?? `${fileName(file)}-${idx}`} className="rounded-2xl border bg-background/50 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="rounded-xl bg-primary/10 p-2 shrink-0">
                        <FileText className="h-4 w-4 text-primary" />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate font-medium">{fileName(file)}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <span>{fileExt(file)}</span>
                          <span>•</span>
                          <span>{formatBytes(fileBytes(file))}</span>
                          <span>•</span>
                          <span>{fileDate(file)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end sm:justify-start">
                      <Badge
                        variant="secondary"
                        className={statusBadgeClass(fileStatus(file))}
                      >
                        {fileStatus(file)}
                      </Badge>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:justify-end">
                    <Button
                      size="sm"
                      variant="destructive"
                      className="w-full sm:w-auto rounded-xl"
                      disabled={!!deletingId}
                      onClick={() => handleDelete(file)}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </div>
              ))
              )}
            </div>
          </CardContent>
        </Card>
    </div>
  )
}
