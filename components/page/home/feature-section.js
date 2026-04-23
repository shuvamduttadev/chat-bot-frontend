import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    ArrowRight,
    Globe,
    FileText,
    Settings,
    GitBranch,
    Lightbulb,
    Quote,
} from "lucide-react"

export default function FeatureSection() {
    return (
        <section className="py-20 lg:py-28 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
                    {/* Left Content */}
                    <div className="space-y-8">
                        <div className="flex items-center space-x-2 mb-6">
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                <FileText className="h-5 w-5 text-white" />
                            </div>
                            <span className="font-semibold text-blue-600">Docs</span>
                        </div>

                        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                            The modern content engine for API docs and product guides.
                        </h2>

                        <p className="text-xl text-gray-600 leading-relaxed">
                            Create beautiful documentation with unlimited guides and API references. Built for teams needing full
                            control and customization — no heavy lifting, no gotchas, no reinventing the wheel.
                        </p>

                        <Button asChild size="lg" className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-lg">
                            <Link href="/docs">
                                Explore docs
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>

                    {/* Right Preview */}
                    <div className="relative">
                        <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6 shadow-xl">
                            {/* Mock Documentation Interface */}
                            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                                {/* Header */}
                                <div className="bg-gray-50 border-b border-gray-200 p-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-4">
                                            <span className="text-sm font-medium text-gray-600">Documentation</span>
                                            <span className="text-sm text-gray-400">Examples</span>
                                            <span className="text-sm text-gray-400">API Reference</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                            <span className="text-xs text-gray-500">Live</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Content Area */}
                                <div className="p-6">
                                    <div className="space-y-4">
                                        <div className="flex items-center space-x-2">
                                            <div className="w-4 h-4 bg-blue-100 rounded"></div>
                                            <span className="text-sm font-medium text-gray-900">Getting Started</span>
                                        </div>
                                        <div className="pl-6 space-y-2">
                                            <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                                            <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                                        </div>

                                        <div className="flex items-center space-x-2 mt-4">
                                            <div className="w-4 h-4 bg-purple-100 rounded"></div>
                                            <span className="text-sm font-medium text-gray-900">API Endpoints</span>
                                        </div>
                                        <div className="pl-6 space-y-2">
                                            <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                                            <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                                            <div className="h-2 bg-gray-200 rounded w-1/3"></div>
                                        </div>

                                        {/* Upload Component Preview */}
                                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm font-medium text-blue-900">Uploads</span>
                                                <span className="text-xs text-blue-600">an Image</span>
                                            </div>
                                            <div className="mt-2 space-y-1">
                                                <div className="h-1 bg-blue-200 rounded w-full"></div>
                                                <div className="h-1 bg-blue-200 rounded w-2/3"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-5xl mx-auto">
                    <Card className="border-0 shadow-sm bg-gray-50 hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                                <FileText className="h-6 w-6 text-blue-600" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">
                                Unlimited guides and API references in a single project.
                            </h3>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-sm bg-gray-50 hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                                <Globe className="h-6 w-6 text-purple-600" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Use custom domains and sub-paths.</h3>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-sm bg-gray-50 hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                                <Settings className="h-6 w-6 text-green-600" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">
                                Go headless and fully customize the UI to match your brand.
                            </h3>
                        </CardContent>
                    </Card>
                </div>

                {/* Additional Features */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
                    <Card className="border-0 shadow-sm bg-gray-50">
                        <CardContent className="p-6">
                            <div className="flex items-start space-x-4">
                                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <GitBranch className="h-5 w-5 text-orange-600" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">Collaborate easily</h3>
                                    <p className="text-sm text-gray-600">Involve the entire team, not just developers.</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-sm bg-gray-50">
                        <CardContent className="p-6">
                            <div className="flex items-start space-x-4">
                                <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <Lightbulb className="h-5 w-5 text-cyan-600" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">
                                        Sync with GitHub for open source contributions.
                                    </h3>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Testimonial */}
                <div className="mt-16 max-w-2xl mx-auto">
                    <Card className="border-0 shadow-sm bg-blue-50">
                        <CardContent className="p-8">
                            <div className="flex items-start space-x-4">
                                <Quote className="h-8 w-8 text-blue-600 flex-shrink-0 mt-1" />
                                <div>
                                    <blockquote className="text-lg text-gray-900 mb-4 italic">
                                        {
                                            "Hashnode's doc creation and collaboration tool is 10x easier, with a top-tier editor and beautiful UI—excited to launch alongside their rel..."
                                        }
                                    </blockquote>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                                        <div>
                                            <p className="font-semibold text-gray-900">Brandon Schimmer</p>
                                            <p className="text-sm text-gray-600">Co-Founder & CEO, Quickbase</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    )
}
