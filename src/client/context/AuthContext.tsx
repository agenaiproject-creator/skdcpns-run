import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { UserProfile } from '../../shared/types';
import { apiFetch } from '../lib/api';
import { setAuthNotice } from '../lib/authNotice';

interface AuthContextValue {
  user: UserProfile | null;
  googleEnabled: boolean;
  turnstileSiteKey: string | null;
  loading: boolean;
  setUser: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  refreshAuth: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [googleEnabled, setGoogleEnabled] = useState(false);
  const [turnstileSiteKey, setTurnstileSiteKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshAuth = useCallback(async () => {
    try {
      const res = await apiFetch<{
        user: UserProfile | null;
        google_enabled: boolean;
        turnstile_site_key?: string | null;
        session_notice_message?: string | null;
      }>('/api/auth/me');
      if (res.session_notice_message) setAuthNotice(res.session_notice_message);
      setUser(res.user);
      setGoogleEnabled(res.google_enabled);
      setTurnstileSiteKey(res.turnstile_site_key ?? null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAuth();
  }, [refreshAuth]);

  const logout = useCallback(async () => {
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, googleEnabled, turnstileSiteKey, loading, setUser, refreshAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
