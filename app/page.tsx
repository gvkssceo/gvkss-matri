'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import MembershipBanner from "@/components/MembershipBanner";
import UsersDisplay from "@/components/UsersDisplay";
import { getCurrentUser, User } from '@/lib/auth';

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    
    if (currentUser) {
      // Redirect to role-specific page
      const userRole = currentUser.role;
      if (userRole === 'admin') {
        router.push('/admin');
      } else {
        router.push(`/${userRole}`);
      }
    } else {
      setLoading(false);
    }
  }, [router]);

  // Show loading state while checking user
  if (loading && user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Redirecting...</div>
      </div>
    );
  }

  // Show home page with membership cards for non-logged-in users
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <MembershipBanner />
      <UsersDisplay />
    </div>
  );
}
