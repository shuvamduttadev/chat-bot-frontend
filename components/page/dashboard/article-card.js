import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Eye,
    Heart,
    MoreHorizontal,
} from "lucide-react"

export default function ArticleCard({ article }) {
    return (
        <Card className="border-0 shadow-sm bg-white hover:shadow-lg transition-shadow rounded-xl overflow-hidden">
            <div className="flex flex-col md:flex-row">
                <Image
                    src={article.image}
                    alt={article.title}
                    className="w-full md:w-48 h-40 object-cover md:rounded-l-xl"
                    width={150}
                    height={160}
                />
                <CardContent className="p-5 flex-1">
                    <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                                <h4 className="font-semibold text-gray-900 text-lg truncate">{article.title}</h4>
                                <Badge
                                    variant={article.status === "Published" ? "default" : "secondary"}
                                    className={
                                        article.status === "Published"
                                            ? "bg-green-100 text-green-700 hover:bg-green-200 text-xs"
                                            : "bg-gray-100 text-gray-700 text-xs"
                                    }
                                >
                                    {article.status}
                                </Badge>
                            </div>
                            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-500">
                                <span>{article.readTime}</span>
                                <div className="flex items-center">
                                    <Eye className="h-4 w-4 mr-1" />
                                    {article.views}
                                </div>
                                <div className="flex items-center">
                                    <Heart className="h-4 w-4 mr-1" />
                                    {article.likes}
                                </div>
                                <span>{article.publishedAt}</span>
                            </div>
                        </div>
                        <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4 text-gray-500" />
                        </Button>
                    </div>
                </CardContent>
            </div>
        </Card>
    )
}
