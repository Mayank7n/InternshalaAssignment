'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { AuthUser, bootstrapAuthFromStorage, refreshBootstrap } from '../lib/auth';
import { api } from '../lib/api';

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const response = await api.get('/auth/me');
      setUser(response.data.user);
    } catch (error) {
      console.error('Failed to fetch user:', error);
      setUser(null);
    }
  };

  const refreshUser = async () => {
    try {
      await refreshBootstrap();
      await fetchUser();
    } catch (error) {
      console.error('Failed to refresh user:', error);
      setUser(null);
    }
  };

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        bootstrapAuthFromStorage();
        
        const token = window.localStorage.getItem('accessToken');
        if (token) {
          // First try to refresh the token to ensure it's valid
          try {
            await refreshBootstrap();
            // Then fetch user data
            await fetchUser();
          } catch (refreshError) {
            console.log('Token refresh failed, clearing storage');
            window.localStorage.removeItem('accessToken');
            setUser(null);
          }
        }
      } catch (error) {
        console.error('Auth initialization failed:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
