import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Plus,
} from "lucide-react"

import ArticleCard from "@/components/page/dashboard/article-card";

export default function BlogsSection({recentArticles}) {
   return (
    <Card className="border-0 shadow-md bg-white rounded-xl mb-12">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-2xl font-bold text-gray-900">Your Blogs</CardTitle>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="hover:bg-gray-100">
            View All
          </Button>
          <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
            <Plus className="mr-2 h-4 w-4" />
            Add New Blog
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {recentArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
