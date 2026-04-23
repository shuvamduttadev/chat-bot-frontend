'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import SettingsHeader from '@/components/page/settings/settings-header';
import SettingsNav from '@/components/page/settings/settings-nav';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useUser } from '@/context/AuthContext';
import {
  getConnectedAccounts,
  disconnectAccount,
  deleteUserAccount,
} from '@/actions/actions';

const PROVIDER_NAMES = {
  github: 'GitHub',
  google: 'Google',
  discord: 'Discord',
  twitter: 'Twitter',
};

export default function AccountSettingsPage() {
  const user = useUser();
  const router = useRouter();

  const [connectedAccounts, setConnectedAccounts] = useState([]);
  const [loadingAccounts, setLoadingAccounts] = useState(true);
  const [disconnecting, setDisconnecting] = useState(null);

  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  /* ---------------- Load connected accounts ---------------- */
  useEffect(() => {
    async function loadAccounts() {
      try {
        const accounts = await getConnectedAccounts();
        setConnectedAccounts(accounts || []);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load connected accounts');
      } finally {
        setLoadingAccounts(false);
      }
    }

    loadAccounts();
  }, []);

  /* ---------------- Disconnect provider ---------------- */
  async function handleDisconnect(provider, providerAccountId) {
    setDisconnecting(provider);
    try {
      await disconnectAccount(provider, providerAccountId);
      setConnectedAccounts((prev) =>
        prev.filter(
          (acc) =>
            !(
              acc.provider === provider &&
              acc.providerAccountId === providerAccountId
            )
        )
      );
      toast.success(
        `${PROVIDER_NAMES[provider] || provider} disconnected`
      );
    } catch (err) {
      console.error(err);
      toast.error('Failed to disconnect account');
    } finally {
      setDisconnecting(null);
    }
  }

  /* ---------------- Delete account ---------------- */
  async function handleDeleteAccount() {
    setIsDeleting(true);
    try {
      await deleteUserAccount();
      toast.success('Account deleted successfully');
      setTimeout(() => router.push('/'), 1500);
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete account');
      setShowConfirmDelete(false);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div>
      <SettingsHeader user={user} />

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <div className="md:w-1/4">
            <SettingsNav activeTab="account" />
          </div>

          {/* Main Content */}
          <div className="md:w-3/4 space-y-6">
            {/* Account Info */}
            <Card>
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium text-gray-900">
                  {user?.email || 'Not provided'}
                </p>
              </CardContent>
            </Card>

            {/* Connected Accounts */}
            <Card>
              <CardHeader>
                <CardTitle>Connected Accounts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {loadingAccounts ? (
                  <p className="text-sm text-gray-500">
                    Loading connected accounts...
                  </p>
                ) : connectedAccounts.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    No connected accounts found.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {connectedAccounts.map((account) => (
                      <div
                        key={`${account.provider}-${account.providerAccountId}`}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div>
                          <p className="font-medium">
                            {PROVIDER_NAMES[account.provider] ||
                              account.provider}
                          </p>
                          <p className="text-sm text-gray-500">
                            Connected
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          disabled={disconnecting === account.provider}
                          onClick={() =>
                            handleDisconnect(
                              account.provider,
                              account.providerAccountId
                            )
                          }
                        >
                          {disconnecting === account.provider
                            ? 'Disconnecting...'
                            : 'Disconnect'}
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="text-red-600">
                  Danger Zone
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-red-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-red-900 mb-2">
                    Delete Account
                  </h4>
                  <p className="text-sm text-red-700 mb-4">
                    Permanently delete your account and all associated
                    data.
                  </p>
                  <Button
                    variant="destructive"
                    onClick={() => setShowConfirmDelete(true)}
                    disabled={isDeleting}
                  >
                    Delete Account
                  </Button>
                </div>

                {showConfirmDelete && (
                  <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                    <p className="text-sm text-yellow-800 mb-4 font-medium">
                      This action cannot be undone.
                    </p>
                    <div className="flex gap-2">
                      <Button
                        variant="destructive"
                        onClick={handleDeleteAccount}
                        disabled={isDeleting}
                      >
                        {isDeleting
                          ? 'Deleting...'
                          : 'Yes, delete my account'}
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() =>
                          setShowConfirmDelete(false)
                        }
                        disabled={isDeleting}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
