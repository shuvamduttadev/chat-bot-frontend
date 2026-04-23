import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Bell,
  Mail,
  Settings,
  Save,
} from 'lucide-react';

export default function NotificationSettings({ notifications, handleNotificationToggle, activeTab }) {
    if (activeTab !== 'notifications') return null;

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-0 shadow-sm bg-white">
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Mail className="h-5 w-5" />
                            Email Notifications
                        </CardTitle>
                        <CardDescription>Manage your email notification preferences</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[
                            { id: 'emailNotifications', label: 'Email Notifications', desc: 'Receive notifications via email' },
                            { id: 'projectUpdates', label: 'Project Updates', desc: 'Updates about your projects' },
                            { id: 'newFollowers', label: 'New Followers', desc: 'When someone follows you' },
                            { id: 'comments', label: 'Comments', desc: 'Comments on your projects' },
                            { id: 'likes', label: 'Likes & Reactions', desc: 'When someone likes your content' },
                            { id: 'weeklyDigest', label: 'Weekly Digest', desc: 'Weekly summary of your activity' },
                        ].map(({ id, label, desc }) => (
                            <div key={id} className="flex items-center justify-between">
                                <div>
                                    <Label htmlFor={id} className="text-sm font-medium">{label}</Label>
                                    <p className="text-xs text-gray-500">{desc}</p>
                                </div>
                                <Switch
                                    id={id}
                                    checked={notifications[id]}
                                    onCheckedChange={() => handleNotificationToggle(id)}
                                />
                            </div>
                        ))}
                    </CardContent>
                </Card>
                <Card className="border-0 shadow-sm bg-white">
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Bell className="h-5 w-5" />
                            Push Notifications
                        </CardTitle>
                        <CardDescription>Manage browser and mobile notifications</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[
                            { id: 'pushNotifications', label: 'Push Notifications', desc: 'Receive push notifications' },
                            { id: 'securityAlerts', label: 'Security Alerts', desc: 'Important security notifications' },
                            { id: 'marketingEmails', label: 'Marketing Emails', desc: 'Product updates and tips' },
                        ].map(({ id, label, desc }) => (
                            <div key={id} className="flex items-center justify-between">
                                <div>
                                    <Label htmlFor={id} className="text-sm font-medium">{label}</Label>
                                    <p className="text-xs text-gray-500">{desc}</p>
                                </div>
                                <Switch
                                    id={id}
                                    checked={notifications[id]}
                                    onCheckedChange={() => handleNotificationToggle(id)}
                                />
                            </div>
                        ))}
                        <div className="pt-4 border-t">
                            <Button variant="outline" className="w-full">
                                <Settings className="mr-2 h-4 w-4" />
                                Configure Browser Notifications
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <div className="flex justify-end">
                <Button>
                    <Save className="mr-2 h-4 w-4" />
                    Save Notification Settings
                </Button>
            </div>
        </div>
    );
}
