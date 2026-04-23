"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Globe, BookOpen } from "lucide-react"

export default function NewsLetterSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Light Blue Gradient Background with Darker Sky Blue */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-300 to-white"></div>

      {/* Content */}
      <div className="relative z-10 py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* Trust Indicators at Top (Commented Out) */}
            {/* <div className="flex flex-wrap justify-center items-center gap-8 mb-12 text-blue-700 text-sm font-medium">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-green-500 rounded-full shadow-sm"></div>
                                <span>Free forever</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-blue-500 rounded-full shadow-sm"></div>
                                <span>No credit card required</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-blue-600 rounded-full shadow-sm"></div>
                                <span>Join 10K+ developers</span>
                            </div>
                        </div> */}

            {/* Main Heading */}
            <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight">
              Ready to Share Your Skills?
            </h2>

            <p className="text-xl lg:text-2xl text-gray-700 mb-12 leading-relaxed max-w-3xl mx-auto">
              Join our community of passionate developers. Share your projects, write about your experiences, and connect
              with like-minded professionals from around the globe.
            </p>

            {/* Secondary Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-lg px-8 py-3 h-auto border-2 border-blue-300 text-blue-700 hover:bg-blue-50 hover:border-blue-400 transition-all duration-300 font-medium rounded-lg"
              >
                <Link href="/about">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Learn More
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-lg px-8 py-3 h-auto border-2 border-blue-300 text-blue-700 hover:bg-blue-50 hover:border-blue-400 transition-all duration-300 font-medium rounded-lg"
              >
                <Link href="/projects">
                  <Globe className="mr-2 h-5 w-5" />
                  Explore Projects
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Seamless transition to white footer */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-white"></div>
    </section>
  )
}