'use client';
import { useState } from 'react';
import Image from 'next/image'
import { useRouter } from 'next/navigation';
// import { toast } from 'sonner';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Eye, Heart, MoreHorizontal, Edit, Archive, EyeOff, Trash2 } from "lucide-react"
// import { deleteProject, updateProjectStatus, archiveProject } from "@/actions/actions";

export default function ProjectCard({ project }) {
  // const router = useRouter();
  // const [open, setOpen] = useState(false);
  // const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  // const [isDeleting, setIsDeleting] = useState(false);
  // const [isUpdating, setIsUpdating] = useState(false);

  // const handleEdit = () => {
  //   router.push(`/dashboard/project/${project.id}`);
  // };

  // const handleDelete = async () => {
  //   setIsDeleting(true);
  //   try {
  //     await deleteProject(project.id);
  //     // toast.success("Project deleted successfully");
  //     setDeleteDialogOpen(false);
  //     setOpen(false);
  //     // Refresh the page to update project list
  //     router.refresh();
  //   } catch (error) {
  //     // toast.error("Failed to delete project");
  //     console.error("Delete error:", error);
  //   } finally {
  //     setIsDeleting(false);
  //   }
  // };

  // const handleTogglePublish = async () => {
  //   setIsUpdating(true);
  //   try {
  //     const newStatus = project.status === "Published" ? "draft" : "published";
  //     await updateProjectStatus(project.id, newStatus);
  //     // toast.success(`Project ${newStatus === "published" ? "published" : "unpublished"} successfully`);
  //     setOpen(false);
  //     router.refresh();
  //   } catch (error) {
  //     // toast.error("Failed to update project status");
  //     console.error("Update error:", error);
  //   } finally {
  //     setIsUpdating(false);
  //   }
  // };

  // const handleArchive = async () => {
  //   setIsUpdating(true);
  //   try {
  //     await archiveProject(project.id);
  //     // toast.success("Project archived successfully");
  //     setOpen(false);
  //     router.refresh();
  //   } catch (error) {
  //     toast.error("Failed to archive project");
  //     console.error("Archive error:", error);
  //   } finally {
  //     setIsUpdating(false);
  //   }
  // };

  return (
    <>
      <div className="border border-gray-200 p-0 bg-white hover:shadow-lg transition-all duration-300 rounded-xl overflow-hidden group">
        <div className="relative p-2">
          <Image
            src={project.image}
            alt={project.title}
            className="w-full h-40 object-cover rounded-lg"
            width={400}
            height={200}
          />
          <span
            className={
              project.status === "Published"
                ? "absolute bottom-2.5 right-2.5 bg-green-100 text-green-700 hover:bg-green-200 text-[10px] px-2 py-1 rounded-md"
                : "absolute bottom-2.5 right-2.5 bg-gray-100 text-gray-700 text-[10px] px-2 py-1 rounded-md"
            }
          >
            {project.status}
          </span>
        </div>
        <div className="p-3 pt-1">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h4 className="font-bold text-gray-900 text-sm truncate">dfsdfsdf</h4>
              <p className="text-xs text-gray-500 mt-1 line-clamp-1">xvcvxc</p>
            </div>
            <DropdownMenu open={open} onOpenChange={setOpen}>
              <DropdownMenuTrigger asChild>
                <button className="p-1 hover:bg-gray-100 rounded-full">
                  <MoreHorizontal className="h-4 w-4 text-gray-500" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem 
                  className="cursor-pointer"
                  onClick={handleEdit}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="cursor-pointer"
                  onClick={handleTogglePublish}
                  disabled={isUpdating}
                >
                  <EyeOff className="mr-2 h-4 w-4" />
                  {project.status === "Published" ? "Unpublish" : "Publish"}
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="cursor-pointer"
                  onClick={handleArchive}
                  disabled={isUpdating}
                >
                  <Archive className="mr-2 h-4 w-4" />
                  Archive
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50"
                  onClick={() => setDeleteDialogOpen(true)}
                  disabled={isDeleting}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                <Eye className="h-3 w-3 mr-1" />
                {project.views}
              </div>
              <div className="flex items-center">
                <Heart className="h-3 w-3 mr-1" />
                {project.likes}
              </div>
            </div>
            <span>{project.lastUpdated}</span>
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {project.tech.slice(0, 3).map((tech, index) => (
              <span
                key={index}
                className="text-[9px] px-1 py-0.5 border border-gray-200 rounded-md"
              >
                {tech}
              </span>
            ))}
            {project.tech.length > 3 && (
              <span className="text-[9px] px-1 py-0.5 border border-gray-200 rounded-md">
                +{project.tech.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Project</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete &quot;{project.title}&quot;? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex gap-3">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-red-600 hover:bg-red-700"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
