import { Settings } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function DashboardWelcome({ user }) {
    return (
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div className="mb-4 lg:mb-0">
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{user.name}</h1>
                <p className="text-gray-600">Welcome back</p>
            </div>
            <div className="flex items-center gap-4">
                <Button variant="outline" size="sm" asChild>
                    <Link href="/dashboard/account-settings">
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                    </Link>
                </Button>
            </div>
        </div>
    )
}
