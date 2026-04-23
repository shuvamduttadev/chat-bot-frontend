import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import ProjectCard from "@/components/page/dashboard/project-card";

export default function ProjectsSection({ recentProjects }) {
    return (
        <Card className="border-none shadow-none rounded-xl mb-12">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-2xl font-bold text-gray-900">Your Projects</CardTitle>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="hover:bg-gray-100">
                        View All
                    </Button>
                    {/* <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
            <Plus className="mr-2 h-4 w-4" />
            Add New Project
          </Button> */}
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {recentProjects?.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
