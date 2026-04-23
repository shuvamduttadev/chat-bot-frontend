import AddProjectHeader from "@/components/page/add-project/add-project-header"

export default function AddProjectSections({ user }) {
    return (
        <div className="bg-gray-50">
            <AddProjectHeader user={user} />
        </div>
    )
}
