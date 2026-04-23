'use client'
import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor'
import { useUser } from "@/context/AuthContext";
export default function ProjectEditor({project}) {
    const user = useUser();
    return (
        <div className="bg-white min-h-screen">
            <SimpleEditor user={user} project={project}/>
        </div>
    )
}
