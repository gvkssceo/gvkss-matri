'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import { getCurrentUser, User } from '@/lib/auth';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import RoleUsersDisplay from '@/components/RoleUsersDisplay';
import RoleSearchBar from '@/components/RoleSearchBar';
import RoleFilterBar from '@/components/RoleFilterBar';

export default function PlatinumPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterGender, setFilterGender] = useState('all');
  const [filterMinAge, setFilterMinAge] = useState('');
  const [filterMaxAge, setFilterMaxAge] = useState('');

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
      return;
    }
    if (currentUser.role !== 'platinum') {
      router.push('/');
      return;
    }
    setUser(currentUser);
    setLoading(false);
  }, [router]);

  const handleClearFilters = () => {
    setFilterRole('all');
    setFilterGender('all');
    setFilterMinAge('');
    setFilterMaxAge('');
  };

  useEffect(() => {
    const handleResetFilters = () => {
      handleClearFilters();
    };
    window.addEventListener('resetFilters', handleResetFilters);
    return () => {
      window.removeEventListener('resetFilters', handleResetFilters);
    };
  }, []);

  if (loading || !user) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <ProtectedRoute>
      <div className="w-full min-h-screen pb-12 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <RoleSearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          <RoleFilterBar
            availableRoles={['silver', 'gold', 'platinum']}
            selectedRole={filterRole}
            selectedGender={filterGender}
            minAge={filterMinAge}
            maxAge={filterMaxAge}
            onRoleChange={setFilterRole}
            onGenderChange={setFilterGender}
            onMinAgeChange={setFilterMinAge}
            onMaxAgeChange={setFilterMaxAge}
            onClearFilters={handleClearFilters}
          />
          <RoleUsersDisplay 
            roles={['silver', 'gold', 'platinum']} 
            currentUserId={user.id} 
            searchQuery={searchQuery}
            filters={{
              role: filterRole,
              gender: filterGender,
              minAge: filterMinAge,
              maxAge: filterMaxAge,
            }}
          />
        </div>
      </div>
    </ProtectedRoute>
  );
}
