'use client';
import { useState } from 'react';

import SettingsHeader from '@/components/page/settings/settings-header';
import SettingsNav from '@/components/page/settings/settings-nav';
import ProfileSettings from '@/components/page/settings/profile-settings';
import NotificationSettings from '@/components/page/settings/notification-settings';
import PrivacySettings from '@/components/page/settings/privacy-settings';
import AppearanceSettings from '@/components/page/settings/appearance-settings';
import SecuritySettings from '@/components/page/settings/security-settings';
import AccountSettings from '@/components/page/settings/account-settings';
import { useUser } from "@/context/AuthContext";
// Main SettingsClientPage Component
export default function AccountSettingsSections() {
  const user = useUser();
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    username: 'johndoe',
    email: 'john.doe@example.com',
    bio: 'Full-stack developer passionate about creating amazing web experiences. I love working with React, Node.js, and modern web technologies.',
    location: 'San Francisco, CA',
    website: 'https://johndoe.dev',
    company: 'Tech Innovations Inc.',
    jobTitle: 'Senior Frontend Developer',
  });

  const [socialLinks, setSocialLinks] = useState({
    github: 'https://github.com/johndoe',
    twitter: 'https://twitter.com/johndoe',
    linkedin: 'https://linkedin.com/in/johndoe',
  });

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

  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    showEmail: false,
    showLocation: true,
    allowIndexing: true,
    showActivity: true,
  });

  const [theme, setTheme] = useState('light');
  const [language, setLanguage] = useState('en');
  const [timezone, setTimezone] = useState('America/Los_Angeles');
  const [showPassword, setShowPassword] = useState(false);
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: '',
  });

  const handleProfileUpdate = (field, value) => {
    setProfileData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSocialUpdate = (platform, value) => {
    setSocialLinks((prev) => ({ ...prev, [platform]: value }));
  };

  const handleNotificationToggle = (setting) => {
    setNotifications((prev) => ({ ...prev, [setting]: !prev[setting] }));
  };

  const handlePrivacyUpdate = (setting, value) => {
    setPrivacy((prev) => ({ ...prev, [setting]: value }));
  };

  return (
    <div className="">
      <SettingsHeader user={user} />
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-1/4">
            <SettingsNav activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
          <div className="md:w-3/4">
            <ProfileSettings
              user={user}
              profileData={profileData}
              socialLinks={socialLinks}
              handleProfileUpdate={handleProfileUpdate}
              handleSocialUpdate={handleSocialUpdate}
              activeTab={activeTab}
            />
            <NotificationSettings
              notifications={notifications}
              handleNotificationToggle={handleNotificationToggle}
              activeTab={activeTab}
            />
            <PrivacySettings
              privacy={privacy}
              handlePrivacyUpdate={handlePrivacyUpdate}
              activeTab={activeTab}
            />
            <AppearanceSettings
              theme={theme}
              setTheme={setTheme}
              language={language}
              setLanguage={setLanguage}
              timezone={timezone}
              setTimezone={setTimezone}
              activeTab={activeTab}
            />
            <SecuritySettings
              passwords={passwords}
              setPasswords={setPasswords}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              activeTab={activeTab}
            />
            <AccountSettings activeTab={activeTab} />
          </div>
        </div>
      </div>
    </div>
  );
}