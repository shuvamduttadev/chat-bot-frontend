import React from 'react'

export default function ReasonSection() {
    return (
        <section className="py-20 lg:py-28 bg-gray-900">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">3 reasons to choose DevShowcase.</h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {/* Card 1 - All-in-One Platform */}
                    <div className="bg-gray-800 rounded-2xl p-8 relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
                                <div className="w-6 h-6 bg-white transform rotate-45"></div>
                            </div>

                            <h3 className="text-xl font-bold text-white mb-4">
                                All-in-one platform — Projects, blogs, and portfolio.
                            </h3>

                            <p className="text-gray-300 mb-8 leading-relaxed">
                                Showcase your projects, write technical blogs, and build your professional portfolio effortlessly on
                                DevShowcase. Keep everything in one place. No more scattered presence across multiple platforms.
                            </p>

                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 bg-purple-600 text-white text-sm rounded-full">Portfolio</span>
                                <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">Projects</span>
                                <span className="px-3 py-1 bg-green-600 text-white text-sm rounded-full">Blogs</span>
                                <span className="px-3 py-1 bg-orange-600 text-white text-sm rounded-full">Showcase</span>
                                <span className="px-3 py-1 bg-pink-600 text-white text-sm rounded-full">Community</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 - Developer-First Design */}
                    <div className="bg-gray-800 rounded-2xl p-8 relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex gap-3 mb-6">
                                <span className="px-3 py-1 bg-blue-500 text-white text-sm rounded-full">Code</span>
                                <span className="px-3 py-1 bg-purple-500 text-white text-sm rounded-full">Design</span>
                            </div>

                            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-6">
                                <div className="w-6 h-6 bg-gray-900 transform rotate-45"></div>
                            </div>

                            <h3 className="text-xl font-bold text-white mb-4">Developer-first design with modern tech stack.</h3>

                            <p className="text-gray-300 mb-8 leading-relaxed">
                                Built by developers, for developers. Clean interfaces, syntax highlighting, GitHub integration, and
                                tools that developers actually want to use.
                            </p>

                            <div className="flex items-center justify-between">
                                <div className="flex gap-2">
                                    <div className="w-6 h-6 bg-gray-600 rounded"></div>
                                    <div className="w-6 h-6 bg-gray-600 rounded"></div>
                                    <div className="w-6 h-6 bg-gray-600 rounded"></div>
                                    <div className="w-6 h-6 bg-gray-600 rounded"></div>
                                    <div className="w-6 h-6 bg-gray-600 rounded"></div>
                                    <div className="w-6 h-6 bg-gray-600 rounded"></div>
                                </div>
                                <span className="px-3 py-1 bg-green-600 text-white text-sm rounded-full">Devs</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 3 - Community & Growth */}
                    <div className="bg-gray-800 rounded-2xl p-8 relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-xl font-bold text-white mb-4">Community-driven with built-in networking.</h3>

                            <p className="text-gray-300 mb-8 leading-relaxed">
                                Connect with like-minded developers, get feedback on your projects, and grow your professional
                                network. Our community helps you succeed.
                            </p>

                            <div className="flex gap-4 mb-6">
                                <div className="w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-lg">$</span>
                                </div>
                                <div className="w-12 h-12 bg-purple-700 rounded-lg flex items-center justify-center">
                                    <div className="w-6 h-6 border-2 border-white rounded-full relative">
                                        <div className="absolute top-1 left-1 w-4 h-2 bg-white rounded-full"></div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span className="text-gray-300 text-sm">Free to use, always</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span className="text-gray-300 text-sm">No hosting headaches</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span className="text-gray-300 text-sm">Focus on creating</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
