'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getCurrentUser, User, isAdmin, isPremiumUser } from '@/lib/auth';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is logged in
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
      return;
    }
    setUser(currentUser);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300';
      case 'platinum':
        return 'bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-300';
      case 'gold':
        return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-300';
      case 'silver':
        return 'bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-300';
      default:
        return 'bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-300';
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-20">
      <div className="bg-white dark:bg-zinc-900 p-8 rounded-lg shadow-lg border border-zinc-200 dark:border-zinc-800">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
        
        <div className="space-y-4">
          <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Welcome back!</p>
            <p className="text-xl font-semibold mt-2">{user.name || user.email}</p>
            <p className="text-sm text-zinc-500 dark:text-zinc-500 mt-1">{user.email}</p>
            <div className="mt-3">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getRoleBadgeColor(user.role)}`}>
                {user.role.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Role-based navigation */}
          <div className="space-y-2">
            {isAdmin(user) && (
              <Link
                href="/admin"
                className="block w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-center"
              >
                Admin Panel
              </Link>
            )}
            {isPremiumUser(user) && (
              <div className="p-3 bg-gradient-to-r from-yellow-50 to-purple-50 dark:from-yellow-900/20 dark:to-purple-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                <p className="text-sm font-semibold text-yellow-800 dark:text-yellow-300">
                  ✨ Premium Member Benefits Active
                </p>
                <p className="text-xs text-yellow-700 dark:text-yellow-400 mt-1">
                  Enjoy exclusive features with your {user.role} membership
                </p>
              </div>
            )}
          </div>

          <button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            Logout
          </button>

          <div className="text-center mt-4">
            <Link href="/" className="text-blue-600 hover:text-blue-700 font-medium">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
