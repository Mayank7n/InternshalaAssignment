'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAccessToken } from '../lib/api';
import { bootstrapAuthFromStorage, refreshBootstrap } from '../lib/auth';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  console.log('AuthGuard rendering...'); // Debug log

  useEffect(() => {
    const run = async () => {
      console.log('AuthGuard useEffect running...'); // Debug log
      try {
        bootstrapAuthFromStorage();
        const token = getAccessToken() || window.localStorage.getItem('accessToken');
        console.log('Token found:', !!token); // Debug log
        if (token) {
          setReady(true);
          return;
        }

        await refreshBootstrap();
        setReady(true);
      } catch (error) {
        console.error('AuthGuard error:', error); // Debug log
        router.replace('/login');
      }
    };

    run();
  }, [router]);

  if (!ready) {
    console.log('AuthGuard not ready, showing loading...'); // Debug log
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
        <div className="text-center">
          <div className="spinner-border" role="status" />
          <div className="text-muted mt-3">Loading...</div>
        </div>
      </div>
    );
  }

  console.log('AuthGuard ready, rendering children...'); // Debug log
  return <>{children}</>;
}
