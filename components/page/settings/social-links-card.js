import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Github,
  Twitter,
  Linkedin,
  Save,
} from 'lucide-react';

export default function SocialLinksCard({ socialLinks, handleSocialUpdate, onSave, isSaving }) {
  return (
    <Card className="border-0 shadow-sm bg-white">
      <CardHeader>
        <CardTitle className="text-lg">Social Links</CardTitle>
        <CardDescription>Connect your social media accounts</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="github" className="flex items-center gap-2">
              <Github className="h-4 w-4" />
              GitHub
            </Label>
            <Input
              id="github"
              value={socialLinks.github}
              onChange={(e) => handleSocialUpdate('github', e.target.value)}
              placeholder="https://github.com/username"
              disabled={isSaving}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="twitter" className="flex items-center gap-2">
              <Twitter className="h-4 w-4" />
              Twitter
            </Label>
            <Input
              id="twitter"
              value={socialLinks.twitter}
              onChange={(e) => handleSocialUpdate('twitter', e.target.value)}
              placeholder="https://twitter.com/username"
              disabled={isSaving}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="linkedin" className="flex items-center gap-2">
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </Label>
            <Input
              id="linkedin"
              value={socialLinks.linkedin}
              onChange={(e) => handleSocialUpdate('linkedin', e.target.value)}
              placeholder="https://linkedin.com/in/username"
              disabled={isSaving}
            />
          </div>
        </div>
        <div className="flex justify-end pt-4">
          <Button 
            onClick={onSave}
            disabled={isSaving}
            className={isSaving ? 'opacity-70 cursor-not-allowed' : ''}
          >
            <Save className="mr-2 h-4 w-4" />
            {isSaving ? 'Saving...' : 'Save Social Links'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
