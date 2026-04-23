import Image from 'next/image'
// import Link from 'next/link'
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import {
    Code2,
    Plus,
    Bell
} from "lucide-react"

import ProfileDropdownMenu from '@/components/profile-dropdown-menu';
// import { useRouter } from "next/navigation";

// // Server Action
// import { createProject } from '@/actions/actions';

export default function DashboardHeader({ user }) {
    // const router = useRouter();

    // const handleCreateProject = async () => {
    //     try {
    //         const project = await createProject();
    //         // console.log('Project created:', project);
    //         router.push(`/dashboard/project/${project.id}`);
    //     } catch (error) {
    //         console.error('Error creating project:', error);
    //         // Handle error appropriately, e.g., show a toast notification
    //     }
    // }
    return (
        <header className="bg-white shadow-none sticky top-0 z-40 border-b border-gray-200">
            <div className="container mx-auto px-4 py-2 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 rounded-lg flex items-center justify-center">
                        <Image
                            src="/images/codesfolio-logo-icon.png"
                            alt="Codesfolio Logo"
                            width={50}
                            height={50}
                        />
                    </div>
                    <span className="font-bold text-xl text-gray-900">Codesfolio</span>
                </div>
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="relative rounded-full">
                        <Bell className="h-3 w-3" />
                        <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                            3
                        </span>
                    </Button>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className={'outline-none'}>
                                <Plus className="mr-2 h-4 w-4" />
                                Add
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem >
                                <Code2 className="mr-2 h-4 w-4" />
                                <span>Project</span>
                            </DropdownMenuItem>
                            {/* <DropdownMenuItem>
                  <BookOpen className="mr-2 h-4 w-4" />
                  <span>Blog</span>
                </DropdownMenuItem> */}
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <ProfileDropdownMenu />
                </div>
            </div>
        </header>
    )
}
