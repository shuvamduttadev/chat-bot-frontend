import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  ChevronLeft,
} from 'lucide-react';

import ProfileDropdownMenu from '@/components/profile-dropdown-menu';

export default function SettingsHeader({ user }) {
  return (
    <header className="bg-white shadow-none sticky top-0 z-40 border-b border-gray-200">
      <div className="container mx-auto px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard">
              <ChevronLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Settings</h1>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <ProfileDropdownMenu user={user} />
        </div>
      </div>
    </header>
  );
}
