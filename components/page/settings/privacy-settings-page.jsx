'use client';
import { useState, useEffect } from 'react';
import SettingsHeader from '@/components/page/settings/settings-header';
import SettingsNav from '@/components/page/settings/settings-nav';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useUser } from "@/context/AuthContext";
import { getUserSettings, updatePrivacySettings } from "@/actions/actions";

export default function PrivacySettingsPage() {
  const user = useUser();
  const [loading, setLoading] = useState(true);
  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    showEmail: false,
    showLocation: true,
    allowIndexing: true,
    showActivity: true,
  });

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const settings = await getUserSettings();
        if (settings) {
          setPrivacy({
            profileVisibility: settings.profileVisibility || 'public',
            showEmail: settings.showEmail ?? false,
            showLocation: settings.showLocation ?? true,
            allowIndexing: settings.allowIndexing ?? true,
            showActivity: settings.showActivity ?? true,
          });
        }
      } catch (error) {
        console.error("Error loading settings:", error);
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  const handlePrivacyUpdate = async (setting, value) => {
    const updatedPrivacy = { ...privacy, [setting]: value };
    setPrivacy(updatedPrivacy);

    try {
      await updatePrivacySettings(updatedPrivacy);
    } catch (error) {
      console.error("Error updating privacy settings:", error);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div>
      <SettingsHeader user={user} />
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-1/4">
            <SettingsNav activeTab="privacy" />
          </div>
          <div className="md:w-3/4">
            <Card className="rounded-lg border shadow-sm">
              <CardHeader>
                <CardTitle>Privacy Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Profile Visibility */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Profile Visibility</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Private</p>
                        <p className="text-sm text-gray-500">Your profile will not be visible to other users</p>
                      </div>
                      <Switch
                        checked={privacy.profileVisibility === 'private'}
                        onCheckedChange={(checked) => handlePrivacyUpdate('profileVisibility', checked ? 'private' : 'public')}
                      />
                    </div>
                  </div>
                </div>

                {/* Personal Information */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Personal Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Show Email</p>
                        <p className="text-sm text-gray-500">Display your email on your profile</p>
                      </div>
                      <Switch
                        checked={privacy.showEmail}
                        onCheckedChange={(checked) => handlePrivacyUpdate('showEmail', checked)}
                      />
                    </div>
                    {/* <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Show Location</p>
                        <p className="text-sm text-gray-500">Display your location on your profile</p>
                      </div>
                      <Switch
                        checked={privacy.showLocation}
                        onCheckedChange={(checked) => handlePrivacyUpdate('showLocation', checked)}
                      />
                    </div> */}
                  </div>
                </div>

                {/* Search & Indexing */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Search & Indexing</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Allow Search Engine Indexing</p>
                        <p className="text-sm text-gray-500">Let search engines index your profile and projects</p>
                      </div>
                      <Switch
                        checked={privacy.allowIndexing}
                        onCheckedChange={(checked) => handlePrivacyUpdate('allowIndexing', checked)}
                      />
                    </div>
                  </div>
                </div>

                {/* Activity */}
                {/* <div className="border-t pt-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Activity</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Show Activity Timeline</p>
                        <p className="text-sm text-gray-500">Display your activity on your profile</p>
                      </div>
                      <Switch
                        checked={privacy.showActivity}
                        onCheckedChange={(checked) => handlePrivacyUpdate('showActivity', checked)}
                      />
                    </div>
                  </div>
                </div> */}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
