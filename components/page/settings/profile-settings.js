
import ProfilePictureCard from '@/components/page/settings/profile-picture-card';
import BasicInfoCard from '@/components/page/settings/basic-Info-card';
import SocialLinksCard from '@/components/page/settings/social-links-card';

export default function ProfileSettings({ user, profileData, socialLinks, handleProfileUpdate, handleSocialUpdate, activeTab }) {
  if (activeTab !== 'profile') return null;
  
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ProfilePictureCard user={user} />
          <BasicInfoCard profileData={profileData} handleProfileUpdate={handleProfileUpdate} />
        </div>
        <SocialLinksCard socialLinks={socialLinks} handleSocialUpdate={handleSocialUpdate} />
      </div>
    );
}
