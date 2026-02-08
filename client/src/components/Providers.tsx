'use client';

import { useEffect, useState } from 'react';
import { ToastContainer } from 'react-toastify';
import { bootstrapAuthFromStorage, refreshBootstrap } from '../lib/auth';
import { AuthProvider } from '../contexts/AuthContext';

export default function Providers({ children }: { children: React.ReactNode }) {
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        bootstrapAuthFromStorage();
        
        const token = window.localStorage.getItem('accessToken');
        if (token) {
          try {
            await refreshBootstrap();
          } catch (error) {
            console.log('Token refresh failed, clearing storage');
            window.localStorage.removeItem('accessToken');
          }
        }
      } catch (error) {
        console.error('Auth initialization failed:', error);
      } finally {
        setIsInitialized(true);
      }
    };

    initializeAuth();

    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);

  useEffect(() => {
    const refreshInterval = setInterval(async () => {
      const token = window.localStorage.getItem('accessToken');
      if (token) {
        try {
          await refreshBootstrap();
        } catch (error) {
          console.log('Auto refresh failed, user may need to re-login');
          window.localStorage.removeItem('accessToken');
        }
      }
    }, 14 * 60 * 1000);

    return () => clearInterval(refreshInterval);
  }, []);

  if (!isInitialized) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-gradient-primary">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-white">Initializing...</p>
        </div>
      </div>
    );
  }

  return (
    <AuthProvider>
      {children}
      <ToastContainer position="top-right" autoClose={2500} newestOnTop closeOnClick pauseOnHover theme="colored" />
    </AuthProvider>
  );
}
