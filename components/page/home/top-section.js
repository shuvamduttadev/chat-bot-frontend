"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Users, Globe } from "lucide-react"

export default function TopSection() {
  return (
    <section className="bg-white relative overflow-hidden py-30 sm:py-30 md:py-40 lg:py-40">
      {/* Light Gradient Background with Neon Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 via-purple-50/30 to-cyan-50/40"></div>
      <div className="absolute inset-0 bg-gradient-to-tl from-blue-200/20 via-pink-200/15 to-cyan-200/20 backdrop-blur-sm"></div>

      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Showcase Your Skills to the
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600">
              {" "}
              World
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join thousands of developers sharing their projects, writing insightful articles, and building their
            professional presence in the global tech community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="text-lg px-8 py-3 h-auto bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Link href="/auth/signup">
                <Users className="mr-2 h-5 w-5" />
                Join Community
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-lg px-8 py-3 h-auto border-2 border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-300 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <Link href="/projects">
                <Globe className="mr-2 h-5 w-5" />
                Explore Projects
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}