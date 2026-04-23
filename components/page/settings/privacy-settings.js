import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Shield,
  Save,
} from 'lucide-react';

export default function PrivacySettings({ privacy, handlePrivacyUpdate, activeTab }) {
    if (activeTab !== 'privacy') return null;

    return (
        <div className="space-y-6">
            <Card className="border-0 shadow-sm bg-white">
                <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                        <Shield className="h-5 w-5" />
                        Privacy Settings
                    </CardTitle>
                    <CardDescription>Control who can see your information and activity</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="profileVisibility">Profile Visibility</Label>
                                <Select
                                    value={privacy.profileVisibility}
                                    onValueChange={(value) => handlePrivacyUpdate('profileVisibility', value)}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="public">Public - Anyone can view</SelectItem>
                                        <SelectItem value="followers">Followers Only</SelectItem>
                                        <SelectItem value="private">Private - Only you</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <Label htmlFor="showEmail" className="text-sm font-medium">Show Email Address</Label>
                                    <p className="text-xs text-gray-500">Display email on your profile</p>
                                </div>
                                <Switch
                                    id="showEmail"
                                    checked={privacy.showEmail}
                                    onCheckedChange={(checked) => handlePrivacyUpdate('showEmail', checked)}
                                />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <Label htmlFor="showLocation" className="text-sm font-medium">Show Location</Label>
                                    <p className="text-xs text-gray-500">Display location on your profile</p>
                                </div>
                                <Switch
                                    id="showLocation"
                                    checked={privacy.showLocation}
                                    onCheckedChange={(checked) => handlePrivacyUpdate('showLocation', checked)}
                                />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <Label htmlFor="allowIndexing" className="text-sm font-medium">Search Engine Indexing</Label>
                                    <p className="text-xs text-gray-500">Allow search engines to index your profile</p>
                                </div>
                                <Switch
                                    id="allowIndexing"
                                    checked={privacy.allowIndexing}
                                    onCheckedChange={(checked) => handlePrivacyUpdate('allowIndexing', checked)}
                                />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <Label htmlFor="showActivity" className="text-sm font-medium">Show Activity Status</Label>
                                    <p className="text-xs text-gray-500">{"Show when you're active"}</p>
                                </div>
                                <Switch
                                    id="showActivity"
                                    checked={privacy.showActivity}
                                    onCheckedChange={(checked) => handlePrivacyUpdate('showActivity', checked)}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="pt-4 border-t">
                        <div className="flex justify-between items-center">
                            <div>
                                <h4 className="text-sm font-medium">Data Export</h4>
                                <p className="text-xs text-gray-500">Download a copy of your data</p>
                            </div>
                            <Button variant="outline">Export Data</Button>
                        </div>
                    </div>
                    <div className="flex justify-end pt-4">
                        <Button>
                            <Save className="mr-2 h-4 w-4" />
                            Save Privacy Settings
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
