// "use client"

// import { LinkIcon } from "lucide-react"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"

// export default function KnowledgeBaseLinksPage() {
//   return (
//     <div className="flex-1 p-6 lg:p-8 max-w-3xl space-y-6">
//       <div>
//         <h1 className="text-2xl font-bold tracking-tight">Links</h1>
//         <p className="text-sm text-muted-foreground mt-1">
//           Add URLs to crawl and index as knowledge sources.
//         </p>
//       </div>

//       <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm">
//         <CardHeader>
//           <div className="flex items-center gap-3">
//             <div className="rounded-xl bg-blue-50 dark:bg-blue-900/20 p-2.5 shrink-0">
//               <LinkIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
//             </div>
//             <div>
//               <CardTitle className="text-base">Add Website URL</CardTitle>
//               <CardDescription>Enter a URL to crawl and add its content to your knowledge base.</CardDescription>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           <div className="grid gap-2">
//             <Label htmlFor="kb-url">Website URL</Label>
//             <div className="flex gap-2">
//               <Input id="kb-url" placeholder="https://example.com/docs" className="flex-1" />
//               <Button className="bg-blue-600 hover:bg-blue-700 shrink-0">Add URL</Button>
//             </div>
//             <p className="text-xs text-muted-foreground">
//               We will crawl this URL and all linked pages within the same domain.
//             </p>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }



"use client"

import { LinkIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function KnowledgeBaseLinksPage() {
  return (
    <div className="flex flex-1 flex-col p-6 lg:p-8">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Links</h1>
        {/* <p className="text-sm text-muted-foreground">
          Add URLs to crawl and index as knowledge sources.
        </p> */}
      </div>

      {/* Coming Soon */}
      <div className="flex flex-1 items-center justify-center min-h-[70vh]">
        <Card className="w-full max-w-xl border-0 shadow-none bg-transparent">
          <CardContent className="flex flex-col items-center justify-center text-center py-12 space-y-5">
            <div className="rounded-2xl bg-blue-500/10 p-5">
              <LinkIcon className="h-12 w-12 text-blue-600 dark:text-blue-400" />
            </div>

            <div className="space-y-2">
              <h4 className="text-md font-semibold tracking-tight">
                Links Integration Coming Soon
              </h4>

              {/* <p className="text-sm text-muted-foreground max-w-md">
                Soon you'll be able to add website URLs, crawl pages, and build
                a searchable knowledge base directly from your documentation and
                content.
              </p> */}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}