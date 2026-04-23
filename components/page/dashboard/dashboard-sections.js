"use client";
import DashboardHeader from '@/components/page/dashboard/dashboard-header';
// import DashboardWelcome from '@/components/page/dashboard/dashboard-welcome';
import ProjectsSection from '@/components/page/dashboard/projects-section';
// import BlogsSection from '@/components/page/dashboard/blogs-section';
// import { useUser } from "@/context/AuthContext";

// Helper function to extract first image from json content
// const getFirstImageFromContent = (jsonContent) => {
//   if (!jsonContent || !jsonContent.content) return null;
  
//   const findImageInContent = (nodes) => {
//     if (!Array.isArray(nodes)) return null;
    
//     for (const node of nodes) {
//       // Check if this node is an image
//       if (node.type === "image" && node.attrs?.src) {
//         return node.attrs.src;
//       }
      
//       // Check if this node has nested content
//       if (node.content && Array.isArray(node.content)) {
//         const image = findImageInContent(node.content);
//         if (image) return image;
//       }
//     }
//     return null;
//   };
  
//   return findImageInContent(jsonContent.content);
// };

// Main Dashboard Component
export default function DashboardSections({ projects = [] }) {
  // const user = useUser();
  // const DEFAULT_IMAGE = "https://img-c.udemycdn.com/course/750x422/5914768_8635_2.jpg";
  
  // // Transform database projects to match expected format
  // const formattedProjects = projects.map((project) => {
  //   // Try to get image from project_media first, then from json_content, then use default
  //   let imageUrl = DEFAULT_IMAGE;
    
  //   if (project.project_media && project.project_media.length > 0) {
  //     imageUrl = project.project_media[0];
  //   } else {
  //     const imageFromContent = getFirstImageFromContent(project.json_content);
  //     if (imageFromContent) {
  //       imageUrl = imageFromContent;
  //     }
  //   }
    
  //   return {
  //     id: project.project_id,
  //     title: project.project_name || "Untitled Project",
  //     description: project.meta_description || "No description",
  //     status: project.status === "published" ? "Published" : "Draft",
  //     views: project.view_count || 0,
  //     likes: 0,
  //     tech: project.tags || [],
  //     lastUpdated: project.updated_at ? new Date(project.updated_at).toLocaleDateString() : "Recently",
  //     image: imageUrl,
  //   };
  // });

  return (
    <>
      <DashboardHeader />
      <div className="pt-8 pb-12">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* <DashboardWelcome user={user} /> */}
          <ProjectsSection />
          {/* <BlogsSection recentArticles={recentArticles}/> */}
        </div>
      </div>
    </>
  );
}
