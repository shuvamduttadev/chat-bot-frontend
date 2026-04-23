'use client';
import { useState, useEffect } from 'react';
import SettingsHeader from '@/components/page/settings/settings-header';
import SettingsNav from '@/components/page/settings/settings-nav';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useUser } from "@/context/AuthContext";
import { getUserSettings, updateAppearanceSettings } from "@/actions/actions";

export default function AppearanceSettingsPage() {
  const user = useUser();
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState('light');
  const [language, setLanguage] = useState('en');
  const [timezone, setTimezone] = useState('America/Los_Angeles');

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const settings = await getUserSettings();
        if (settings) {
          setTheme(settings.theme || 'light');
          setLanguage(settings.language || 'en');
          setTimezone(settings.timezone || 'America/Los_Angeles');
        }
      } catch (error) {
        console.error("Error loading settings:", error);
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  const handleAppearanceChange = async (field, value) => {
    if (field === 'theme') setTheme(value);
    if (field === 'language') setLanguage(value);
    if (field === 'timezone') setTimezone(value);

    try {
      const appearanceData = {
        theme: field === 'theme' ? value : theme,
        language: field === 'language' ? value : language,
        timezone: field === 'timezone' ? value : timezone,
      };
      await updateAppearanceSettings(appearanceData);
    } catch (error) {
      console.error("Error updating appearance settings:", error);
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
            <SettingsNav activeTab="appearance" />
          </div>
          <div className="md:w-3/4">
            <Card className="rounded-lg border shadow-sm">
              <CardHeader>
                <CardTitle>Appearance & Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Theme */}
                {/* <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Theme</h3>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Preferred Color Scheme
                    </label>
                    <Select
                      value={theme}
                      onValueChange={(value) => handleAppearanceChange('theme', value)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="auto">Auto (System)</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500 mt-2">
                      Choose how the interface looks to you
                    </p>
                  </div>
                </div> */}

                {/* Language */}
                {/* <div className="border-t pt-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Language</h3>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Preferred Language
                    </label>
                    <Select
                      value={language}
                      onValueChange={(value) => handleAppearanceChange('language', value)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Spanish</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                        <SelectItem value="de">German</SelectItem>
                        <SelectItem value="it">Italian</SelectItem>
                        <SelectItem value="pt">Portuguese</SelectItem>
                        <SelectItem value="ja">Japanese</SelectItem>
                        <SelectItem value="zh">Chinese</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500 mt-2">
                      Select the language for the user interface
                    </p>
                  </div>
                </div> */}

                {/* Timezone */}
                {/* <div className="border-t pt-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Timezone</h3>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Your Timezone
                    </label>
                    <Select
                      value={timezone}
                      onValueChange={(value) => handleAppearanceChange('timezone', value)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                        <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                        <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                        <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                        <SelectItem value="Europe/London">London (GMT)</SelectItem>
                        <SelectItem value="Europe/Paris">Central European Time (CET)</SelectItem>
                        <SelectItem value="Europe/Moscow">Moscow Time (MSK)</SelectItem>
                        <SelectItem value="Asia/Dubai">Gulf Standard Time (GST)</SelectItem>
                        <SelectItem value="Asia/Kolkata">India Standard Time (IST)</SelectItem>
                        <SelectItem value="Asia/Bangkok">Indochina Time (ICT)</SelectItem>
                        <SelectItem value="Asia/Hong_Kong">Hong Kong Time (HKT)</SelectItem>
                        <SelectItem value="Asia/Tokyo">Japan Standard Time (JST)</SelectItem>
                        <SelectItem value="Australia/Sydney">Australian Eastern Time (AEDT)</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500 mt-2">
                      Used for displaying dates and times
                    </p>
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
