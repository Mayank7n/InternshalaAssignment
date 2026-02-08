'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { login } from '../../lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(email, password);
      toast.success('Logged in successfully');
      router.replace('/dashboard');
    } catch (err: any) {
      const msg = err?.response?.data?.error || 'Login failed';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center" style={{ backgroundColor: '#f5f5f5' }}>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-5">
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="card border-0 shadow" style={{ backgroundColor: '#ffffff' }}>
                <div className="card-body p-5">
                  <div className="text-center mb-4">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                      className="d-inline-flex align-items-center justify-content-center rounded-lg bg-dark text-white mb-3"
                      style={{ width: "60px", height: "60px" }}
                    >
                      <i className="bi bi-check2-square fs-4"></i>
                    </motion.div>
                    
                    <motion.h1 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                      className="h3 fw-bold mb-2"
                      style={{ color: '#111827' }}
                    >
                      Welcome Back
                    </motion.h1>
                    
                    <motion.p 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                      className="text-muted"
                    >
                      Enter your credentials to access your tasks
                    </motion.p>
                  </div>

                  <motion.form 
                    onSubmit={onSubmit} 
                    className="d-grid gap-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    <div>
                      <label className="form-label fw-semibold" style={{ color: '#111827' }}>
                        Email
                      </label>
                      <input
                        className="form-control form-control-lg"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        style={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                      />
                    </div>

                    <div>
                      <label className="form-label fw-semibold" style={{ color: '#111827' }}>
                        Password
                      </label>
                      <input
                        className="form-control form-control-lg"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        style={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                      />
                    </div>

                    <button 
                      className="btn btn-lg fw-semibold" 
                      disabled={loading} 
                      type="submit"
                      style={{ 
                        backgroundColor: '#111827', 
                        color: '#ffffff', 
                        border: 'none',
                        borderRadius: '8px',
                        padding: '0.75rem'
                      }}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" />
                          Signing in…
                        </>
                      ) : (
                        'Sign In'
                      )}
                    </button>
                  </motion.form>

                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="text-center mt-4"
                  >
                    <span className="text-muted">Don't have an account? </span>
                    <Link 
                      href="/register" 
                      className="text-decoration-none fw-semibold"
                      style={{ color: '#111827' }}
                    >
                      Sign up
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
