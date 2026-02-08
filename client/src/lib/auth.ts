import { api, setAccessToken } from './api';

export type AuthUser = {
  id: string;
  email: string;
  createdAt: string;
};

export const bootstrapAuthFromStorage = () => {
  if (typeof window === 'undefined') return;
  const token = window.localStorage.getItem('accessToken');
  if (token) setAccessToken(token);
};

export const refreshBootstrap = async () => {
  const res = await api.post('/auth/refresh', {});
  const { accessToken } = res.data;
  if (typeof window !== 'undefined') {
    window.localStorage.setItem('accessToken', accessToken);
  }
  setAccessToken(accessToken);
};

export const register = async (email: string, password: string) => {
  const res = await api.post('/auth/register', { email, password });
  const { accessToken, user } = res.data;
  if (typeof window !== 'undefined') {
    window.localStorage.setItem('accessToken', accessToken);
  }
  setAccessToken(accessToken);
  return user as AuthUser;
};

export const login = async (email: string, password: string) => {
  const res = await api.post('/auth/login', { email, password });
  const { accessToken, user } = res.data;
  if (typeof window !== 'undefined') {
    window.localStorage.setItem('accessToken', accessToken);
  }
  setAccessToken(accessToken);
  return user as AuthUser;
};

export const logout = async () => {
  try {
    await api.post('/auth/logout', {});
  } finally {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem('accessToken');
    }
    setAccessToken(null);
  }
};
