'use client';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import SettingsHeader from '@/components/page/settings/settings-header';
import SettingsNav from '@/components/page/settings/settings-nav';
import ProfileInfoCard from '@/components/page/settings/basic-Info-card';
import ProfilePictureCard from '@/components/page/settings/profile-picture-card';
import SocialLinksCard from '@/components/page/settings/social-links-card';
import { useUser } from "@/context/AuthContext";
import { getUserSettings, updateUserProfile, updateSocialLinks } from "@/actions/actions";
import { useRouter } from 'next/navigation';

export default function ProfileSettingsPage() {
  const user = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: user?.email || '',
    bio: '',
    location: '',
    website: '',
    company: '',
    jobTitle: '',
  });

  const [socialLinks, setSocialLinks] = useState({
    github: '',
    twitter: '',
    linkedin: '',
  });

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const settings = await getUserSettings();
        if (settings) {
          setProfileData({
            firstName: settings.firstName || '',
            lastName: settings.lastName || '',
            username: settings.username || '',
            email: user?.email || '',
            bio: settings.bio || '',
            location: settings.location || '',
            website: settings.website || '',
            company: settings.company || '',
            jobTitle: settings.jobTitle || '',
          });
          setSocialLinks({
            github: settings.github || '',
            twitter: settings.twitter || '',
            linkedin: settings.linkedin || '',
          });
        }
      } catch (error) {
        console.error("Error loading settings:", error);
        toast.error('Failed to load settings');
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, [user?.email]);

  const handleProfileUpdate = (field, value) => {
    const updatedData = { ...profileData, [field]: value };
    setProfileData(updatedData);
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    try {
      await updateUserProfile(profileData);
      toast.success('Profile updated successfully');
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error('Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSocialUpdate = (platform, value) => {
    const updatedLinks = { ...socialLinks, [platform]: value };
    setSocialLinks(updatedLinks);
  };

  const handleSaveSocial = async () => {
    setIsSaving(true);
    try {
      await updateSocialLinks(socialLinks);
      toast.success('Social links updated successfully');
    } catch (error) {
      console.error("Error updating social links:", error);
      toast.error('Failed to update social links');
    } finally {
      setIsSaving(false);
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
            <SettingsNav activeTab="profile" />
          </div>
          <div className="md:w-3/4 space-y-6">
            <ProfilePictureCard user={user} />
            <ProfileInfoCard
              profileData={profileData}
              handleProfileUpdate={handleProfileUpdate}
              onSave={handleSaveProfile}
              isSaving={isSaving}
            />
            <SocialLinksCard
              socialLinks={socialLinks}
              handleSocialUpdate={handleSocialUpdate}
              onSave={handleSaveSocial}
              isSaving={isSaving}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
