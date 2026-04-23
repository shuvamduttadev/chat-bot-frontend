import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Trash2,
  Check,
  AlertTriangle,
} from 'lucide-react';

export default function AccountSettings({ activeTab }) {
    if (activeTab !== 'account') return null;

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-0 shadow-sm bg-white">
                    <CardHeader>
                        <CardTitle className="text-lg">Account Information</CardTitle>
                        <CardDescription>View your account details and status</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Account ID</span>
                                <span className="text-sm font-medium">USR-123456789</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Member Since</span>
                                <span className="text-sm font-medium">January 2024</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Account Type</span>
                                <Badge className="bg-blue-100 text-blue-700">Free</Badge>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Email Verified</span>
                                <Badge className="bg-green-100 text-green-700">
                                    <Check className="mr-1 h-3 w-3" />
                                    Verified
                                </Badge>
                            </div>
                        </div>
                        <div className="pt-4 border-t">
                            <Button variant="outline" className="w-full">
                                Upgrade to Pro
                            </Button>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-0 shadow-sm bg-white border-red-200">
                    <CardHeader>
                        <CardTitle className="text-lg text-red-600 flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5" />
                            Danger Zone
                        </CardTitle>
                        <CardDescription>Irreversible and destructive actions</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-3">
                            <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                                <h4 className="text-sm font-medium text-red-800 mb-1">Deactivate Account</h4>
                                <p className="text-xs text-red-600 mb-3">
                                    Temporarily disable your account. You can reactivate it later.
                                </p>
                                <Button variant="outline" size="sm" className="border-red-300 text-red-600 hover:bg-red-50">
                                    Deactivate Account
                                </Button>
                            </div>
                            <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                                <h4 className="text-sm font-medium text-red-800 mb-1">Delete Account</h4>
                                <p className="text-xs text-red-600 mb-3">
                                    Permanently delete your account and all associated data. This cannot be undone.
                                </p>
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="destructive" size="sm">
                                            <Trash2 className="mr-2 h-4 w-4" />
                                            Delete Account
                                        </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                This action cannot be undone. This will permanently delete your account and remove all
                                                your data from our servers including projects, articles, and profile information.
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                            <AlertDialogAction className="bg-red-600 hover:bg-red-700">
                                                Yes, delete my account
                                            </AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
