'use client';
import { useState, useEffect } from 'react';
import SettingsHeader from '@/components/page/settings/settings-header';
import SettingsNav from '@/components/page/settings/settings-nav';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useUser } from "@/context/AuthContext";
import { getUserSettings, updateNotificationSettings } from "@/actions/actions";
import { Button } from "@/components/ui/button";

export default function NotificationsSettingsPage() {
  const user = useUser();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    projectUpdates: true,
    newFollowers: true,
    comments: true,
    likes: false,
    weeklyDigest: true,
    securityAlerts: true,
    marketingEmails: false,
  });

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const settings = await getUserSettings();
        if (settings) {
          setNotifications({
            emailNotifications: settings.emailNotifications ?? true,
            pushNotifications: settings.pushNotifications ?? true,
            projectUpdates: settings.projectUpdates ?? true,
            newFollowers: settings.newFollowers ?? true,
            comments: settings.comments ?? true,
            likes: settings.likes ?? false,
            weeklyDigest: settings.weeklyDigest ?? true,
            securityAlerts: settings.securityAlerts ?? true,
            marketingEmails: settings.marketingEmails ?? false,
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

  const handleNotificationToggle = async (setting) => {
    const updatedNotifications = {
      ...notifications,
      [setting]: !notifications[setting]
    };
    setNotifications(updatedNotifications);

    setSaving(true);
    try {
      await updateNotificationSettings(updatedNotifications);
    } catch (error) {
      console.error("Error updating notifications:", error);
    } finally {
      setSaving(false);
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
            <SettingsNav activeTab="notifications" />
          </div>
          <div className="md:w-3/4">
            <Card className="rounded-lg border shadow-sm">
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Email Notifications Section */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Email Notifications</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Email Notifications</p>
                        <p className="text-sm text-gray-500">Receive email notifications</p>
                      </div>
                      <Switch
                        checked={notifications.emailNotifications}
                        onCheckedChange={() => handleNotificationToggle('emailNotifications')}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Project Updates</p>
                        <p className="text-sm text-gray-500">Get notified about project changes</p>
                      </div>
                      <Switch
                        checked={notifications.projectUpdates}
                        onCheckedChange={() => handleNotificationToggle('projectUpdates')}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">New Followers</p>
                        <p className="text-sm text-gray-500">Notify when someone follows you</p>
                      </div>
                      <Switch
                        checked={notifications.newFollowers}
                        onCheckedChange={() => handleNotificationToggle('newFollowers')}
                      />
                    </div>
                  </div>
                </div>

                {/* Activity Notifications */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Activity Notifications</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Comments</p>
                        <p className="text-sm text-gray-500">Get notified about comments on your projects</p>
                      </div>
                      <Switch
                        checked={notifications.comments}
                        onCheckedChange={() => handleNotificationToggle('comments')}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Likes</p>
                        <p className="text-sm text-gray-500">Get notified when someone likes your projects</p>
                      </div>
                      <Switch
                        checked={notifications.likes}
                        onCheckedChange={() => handleNotificationToggle('likes')}
                      />
                    </div>
                  </div>
                </div>

                {/* Digest & Alerts */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Digest & Alerts</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Weekly Digest</p>
                        <p className="text-sm text-gray-500">Receive weekly summary of your activity</p>
                      </div>
                      <Switch
                        checked={notifications.weeklyDigest}
                        onCheckedChange={() => handleNotificationToggle('weeklyDigest')}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Security Alerts</p>
                        <p className="text-sm text-gray-500">Get alerted about account security issues</p>
                      </div>
                      <Switch
                        checked={notifications.securityAlerts}
                        onCheckedChange={() => handleNotificationToggle('securityAlerts')}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Marketing Emails</p>
                        <p className="text-sm text-gray-500">Receive news and updates from Codesfolio</p>
                      </div>
                      <Switch
                        checked={notifications.marketingEmails}
                        onCheckedChange={() => handleNotificationToggle('marketingEmails')}
                      />
                    </div>
                  </div>
                </div>

                {/* Push Notifications */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Push Notifications</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Push Notifications</p>
                        <p className="text-sm text-gray-500">Receive push notifications in your browser</p>
                      </div>
                      <Switch
                        checked={notifications.pushNotifications}
                        onCheckedChange={() => handleNotificationToggle('pushNotifications')}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
