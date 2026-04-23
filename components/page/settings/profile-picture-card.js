'use client';
import { useState, useRef } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Upload,
  Camera,
} from 'lucide-react';

export default function ProfilePictureCard({ user }) {
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState(user?.image || null);
    const fileInputRef = useRef(null);

    const handleFileSelect = async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            toast.error('Please select an image file');
            return;
        }

        // Validate file size (2MB max)
        if (file.size > 2 * 1024 * 1024) {
            toast.error('File size must be less than 2MB');
            return;
        }

        // Show preview
        const reader = new FileReader();
        reader.onload = (e) => {
            setPreview(e.target?.result);
        };
        reader.readAsDataURL(file);

        // Upload file
        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('file', file);

            const response = await fetch('/api/upload-avatar', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('Upload failed');
            }

            const data = await response.json();
            toast.success('Profile picture updated successfully');
            // Optionally refresh the page or update user context here
        } catch (error) {
            console.error('Upload error:', error);
            toast.error('Failed to upload profile picture');
            setPreview(user?.image || null); // Reset preview on error
        } finally {
            setUploading(false);
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <Card className="border-0 shadow-sm bg-white">
            <CardHeader>
                <CardTitle className="text-lg">Profile Picture</CardTitle>
                <CardDescription>Update your profile photo</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex flex-col items-center space-y-4">
                    <Avatar className="h-24 w-24">
                        <AvatarImage src={preview || '/placeholder.svg?height=96&width=96'} alt="Profile" />
                        <AvatarFallback className="bg-blue-100 text-blue-600 text-2xl font-semibold">
                            {user?.name?.[0] || 'JD'}
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex gap-2">
                        <Button 
                            size="sm" 
                            variant="outline"
                            onClick={handleUploadClick}
                            disabled={uploading}
                        >
                            <Upload className="mr-2 h-4 w-4" />
                            {uploading ? 'Uploading...' : 'Upload'}
                        </Button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleFileSelect}
                            className="hidden"
                            disabled={uploading}
                        />
                    </div>
                    <p className="text-xs text-gray-500 text-center">JPG, PNG. Max size 2MB.</p>
                </div>
            </CardContent>
        </Card>
    );
}
