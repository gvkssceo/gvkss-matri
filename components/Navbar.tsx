'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getCurrentUser, User, isAdmin } from '@/lib/auth';

function Navbar() {
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setUser(getCurrentUser());
  }, [pathname]);

  return (
    <nav className='bg-zinc-100 dark:bg-zinc-900 py-4 border-b border-zinc-200 dark:border-zinc-800 fixed w-full z-10 top-0'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center'>
          <Link href="/" className='text-xl font-bold text-zinc-900 dark:text-zinc-100'>
            Login App
          </Link>
          <div className='flex gap-4 items-center'>
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className='text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium'
                >
                  Dashboard
                </Link>
                {isAdmin(user) && pathname !== '/admin' && (
                  <Link
                    href="/admin"
                    className='text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium'
                  >
                    Admin
                  </Link>
                )}
              </>
            ) : (
              <>
                {pathname !== '/login' && (
                  <Link
                    href="/login"
                    className='text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium'
                  >
                    Login
                  </Link>
                )}
                {pathname !== '/register' && (
                  <Link
                    href="/register"
                    className='text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium'
                  >
                    Register
                  </Link>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;