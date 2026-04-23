"use client"

import { Code2, BookOpen, Users } from "lucide-react"

const platformStats = [
  {
    icon: Users,
    title: "10K+ Developers",
    description: "Join a thriving community of passionate developers from around the world",
  },
  {
    icon: Code2,
    title: "5K+ Projects",
    description: "Discover innovative projects and get inspired by creative solutions",
  },
  {
    icon: BookOpen,
    title: "2K+ Articles",
    description: "Learn from in-depth tutorials and insights shared by the community",
  },
]

export default function PlatformStatsSection() {
  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {platformStats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="text-center text-white group p-6 rounded-lg transition-all duration-300 hover:border-2 hover:border-blue-400 hover:bg-gray-800/50"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{stat.title}</h3>
                <p className="text-blue-100">{stat.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}