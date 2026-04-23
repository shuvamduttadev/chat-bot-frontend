'use client';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
    Drawer,
    DrawerContent,
    DrawerTrigger,
    DrawerTitle
} from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import {
    User,
    Bell,
    Shield,
    Palette,
    Key,
    Settings,
} from 'lucide-react';

export default function SettingsNav({ activeTab, setActiveTab }) {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const pathname = usePathname();

    const tabs = [
        { value: 'profile', label: 'Profile', icon: User, href: '/dashboard/account-settings/profile' },
        { value: 'notifications', label: 'Notifications', icon: Bell, href: '/dashboard/account-settings/notifications' },
        { value: 'privacy', label: 'Privacy', icon: Shield, href: '/dashboard/account-settings/privacy' },
        { value: 'account', label: 'Account', icon: Settings, href: '/dashboard/account-settings/account' },
    ];

    const isActive = (href) => {
        const lastSegment = href.split('/').pop();
        const pathSegments = pathname.split('/');
        const currentSegment = pathSegments[pathSegments.length - 1];
        return lastSegment === currentSegment;
    };

    return (
        <>
            {/* Desktop: Vertical Sidebar */}
            <div className="hidden md:block rounded-lg border-0 px-4 shadow-none sticky top-22">
                <nav className="space-y-1">
                    {tabs.map((tab) => (
                        <Link
                            key={tab.value}
                            href={tab.href}
                            className={`w-full flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors block ${isActive(tab.href)
                                    ? 'bg-blue-50 text-blue-600'
                                    : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            <tab.icon className="h-4 w-4" />
                            {tab.label}
                        </Link>
                    ))}
                </nav>
            </div>

            {/* Mobile: Drawer Trigger */}
            <div className="md:hidden">
                <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
                    <DrawerTrigger asChild>
                        <Button variant="outline" className="w-full">
                            <Settings className="mr-2 h-4 w-4" />
                            Menu
                        </Button>
                    </DrawerTrigger>
                    <DrawerContent className="p-4">
                        <DrawerTitle className="text-lg font-semibold mb-4">Settings</DrawerTitle>
                        <div className="grid grid-cols-3 gap-4 my-2">
                            {tabs.map((tab) => (
                                <Link
                                    key={tab.value}
                                    href={tab.href}
                                    onClick={() => setIsDrawerOpen(false)}
                                    className={`flex flex-col items-center justify-center p-4 rounded-lg border transition-colors ${isActive(tab.href)
                                            ? 'bg-blue-50 border-blue-500 text-blue-600'
                                            : 'border-gray-200 text-gray-600 hover:bg-gray-100'
                                        }`}
                                >
                                    <tab.icon className="h-6 w-6 mb-2" />
                                    <span className="text-xs font-medium">{tab.label}</span>
                                </Link>
                            ))}
                        </div>
                    </DrawerContent>
                </Drawer>
            </div>
        </>
    );
}
