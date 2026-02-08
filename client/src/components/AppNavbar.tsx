'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { logout } from '../lib/auth';
import { useAuth } from '../contexts/AuthContext';

export default function AppNavbar() {
  const router = useRouter();
  const { user, refreshUser } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 992px)');

    const sync = () => {
      const desktop = mq.matches;
      setIsDesktop(desktop);
      setNavOpen(desktop);
    };

    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const collapseClassName = isDesktop
    ? 'navbar-collapse'
    : `collapse navbar-collapse ${navOpen ? 'show' : ''}`;

  // Always show logout button - remove all conditions for testing
  const onLogout = async () => {
    console.log('Logout button clicked!'); // Debug log
    try {
      await logout();
      toast.success('Logged out successfully');
      console.log('Logout successful, redirecting...');
    } catch (error) {
      console.error('Logout error:', error);
      toast.info('Logged out');
    } finally {
      console.log('Redirecting to login...');
      setNavOpen(false);
      router.replace('/login');
    }
  };

  const getUserInitials = (email: string) => {
    return email.charAt(0).toUpperCase();
  };

  const getUserDisplayName = (email: string) => {
    const username = email.split('@')[0];
    return username.charAt(0).toUpperCase() + username.slice(1);
  };

  console.log('AppNavbar rendering...'); // Debug log

  return (
    <nav className="navbar navbar-expand-lg navbar-light position-relative" style={{ 
      backgroundColor: '#ffffff', 
      borderBottom: '1px solid #e0e0e0', 
      padding: '1rem 0',
      animation: 'fadeInSlide 1s ease-out'
    }}>
      <div className="container">
        <div className="d-flex align-items-center">
          <div className="d-flex align-items-center justify-content-center rounded-lg bg-dark text-white me-3" style={{ 
            width: '40px', 
            height: '40px', 
            padding: '0.5rem',
            animation: 'pulse 2s infinite'
          }}>
            <i className="bi bi-check2-square" style={{ fontSize: '1.5rem' }}></i>
          </div>
          <div>
            <Link className="navbar-brand fw-bold mb-0" href="/dashboard" style={{ 
              color: '#111827', 
              fontSize: '1.25rem',
              animation: 'glow 3s ease-in-out infinite'
            }}>
              Task Manager
            </Link>
            {user && (
              <div className="small text-muted" style={{ lineHeight: '1' }}>
                {user.email}
              </div>
            )}
          </div>
        </div>

        <div className="d-flex align-items-center">
          <button 
            className="btn btn-link text-decoration-none d-flex align-items-center" 
            style={{ 
              color: '#111827', 
              background: 'transparent', 
              border: 'none', 
              padding: '0.5rem 1rem',
              animation: 'float 3s ease-in-out infinite'
            }}
            onClick={() => {
              console.log('Logout button clicked!');
              onLogout();
            }}
            type="button"
          >
            <i className="bi bi-box-arrow-right" style={{ fontSize: '1rem', marginRight: '0.5rem' }}></i>
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInSlide {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.7);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 0 0 10px rgba(255, 255, 255, 0);
          }
        }

        @keyframes glow {
          0%, 100% {
            text-shadow: 0 0 5px rgba(99, 102, 241, 0.5);
          }
          50% {
            text-shadow: 0 0 20px rgba(99, 102, 241, 0.8);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-3px);
          }
        }
      `}</style>
    </nav>
  );
}
