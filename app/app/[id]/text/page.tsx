// "use client"

// import { useState } from "react"
// import { TypeIcon, Save } from "lucide-react"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Textarea } from "@/components/ui/textarea"

// export default function KnowledgeBaseTextPage() {
//   const [title, setTitle] = useState("")
//   const [content, setContent] = useState("")

//   return (
//     <div className="flex-1 p-6 lg:p-8 max-w-3xl space-y-6">
//       <div>
//         <h1 className="text-2xl font-bold tracking-tight">Text</h1>
//         <p className="text-sm text-muted-foreground mt-1">
//           Paste or write text content to add directly to your knowledge base.
//         </p>
//       </div>

//       <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
//         <CardHeader>
//           <div className="flex items-center gap-3">
//             <div className="rounded-xl bg-violet-50 dark:bg-violet-900/20 p-2.5 shrink-0">
//               <TypeIcon className="h-5 w-5 text-violet-600 dark:text-violet-400" />
//             </div>
//             <div>
//               <CardTitle className="text-base">Add Text Content</CardTitle>
//               <CardDescription>Write or paste text that will be indexed as a knowledge source.</CardDescription>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           <div className="grid gap-2">
//             <Label htmlFor="text-title">Title</Label>
//             <Input
//               id="text-title"
//               value={title}
//               onChange={(e) => setTitle(e.target.value)}
//               placeholder="e.g. Refund Policy"
//             />
//           </div>
//           <div className="grid gap-2">
//             <Label htmlFor="text-content">Content</Label>
//             <Textarea
//               id="text-content"
//               value={content}
//               onChange={(e) => setContent(e.target.value)}
//               placeholder="Paste or type your content here…"
//               rows={10}
//               className="resize-y"
//             />
//           </div>
//           <div className="flex justify-end">
//             <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
//               <Save className="h-4 w-4" />
//               Save to Knowledge Base
//             </Button>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }


"use client"

import { TypeIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function KnowledgeBaseTextPage() {
  return (
    <div className="flex flex-1 flex-col p-6 lg:p-8">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Text</h1>
        {/* <p className="text-sm text-muted-foreground">
          Paste or write text content to add directly to your knowledge base.
        </p> */}
      </div>

      {/* Coming Soon */}
      <div className="flex flex-1 items-center justify-center min-h-[70vh]">
        <Card className="w-full max-w-xl border-0 shadow-none bg-transparent">
          <CardContent className="flex flex-col items-center justify-center text-center py-12 space-y-5">
            <div className="rounded-2xl bg-violet-500/10 p-5">
              <TypeIcon className="h-12 w-12 text-violet-600 dark:text-violet-400" />
            </div>

            <div className="space-y-2">
              <h4 className="text-md font-semibold tracking-tight">
                Text Knowledge Base Coming Soon
              </h4>

              {/* <p className="text-sm text-muted-foreground max-w-md">
                Soon you'll be able to create, edit, and manage custom text
                content directly inside your knowledge base for smarter AI
                responses.
              </p> */}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}