'use client';

import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const { data: session } = useSession();
  const router = useRouter();

  const handleSignOut = () => {
    signOut({ callbackUrl: '/login' });
  };

  return (
    <div className="ml-32 p-6">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Settings</h1>

        {/* Account Section */}
        <div className="bg-white/60 backdrop-blur-lg rounded-lg p-6 shadow-md border border-white/30 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Account</h2>
          {session?.user && (
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-600">Email</label>
                <p className="font-medium text-gray-800">{session.user.email}</p>
              </div>
              <div>
                <label className="text-sm text-gray-600">Name</label>
                <p className="font-medium text-gray-800">{session.user.name || 'Not set'}</p>
              </div>
            </div>
          )}
        </div>

        {/* Preferences Section */}
        <div className="bg-white/60 backdrop-blur-lg rounded-lg p-6 shadow-md border border-white/30 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Preferences</h2>
          <div className="space-y-3">
            <label className="flex items-center">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
              <span className="ml-2 text-sm text-gray-700">Email notifications</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
              <span className="ml-2 text-sm text-gray-700">Messages from community</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="w-4 h-4 rounded" />
              <span className="ml-2 text-sm text-gray-700">Marketing emails</span>
            </label>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-red-50/60 backdrop-blur-lg rounded-lg p-6 shadow-md border border-red-200/30">
          <h2 className="text-lg font-semibold text-red-800 mb-4">Danger Zone</h2>
          <button 
            onClick={handleSignOut}
            className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
