import type { User } from 'firebase/auth';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { getApiErrorMessage } from '@/services';
import { authService } from '@/services';
import type { ApiUser } from '@/types';

type AuthContextValue = {
  error: string | null;
  firebaseUser: User | null;
  initializing: boolean;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<ApiUser>;
  logout: () => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<ApiUser>;
  user: ApiUser | null;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [user, setUser] = useState<ApiUser | null>(null);
  const [initializing, setInitializing] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = authService.subscribeToAuthState(async (nextUser) => {
      setFirebaseUser(nextUser);

      if (!nextUser) {
        setUser(null);
        setInitializing(false);
        return;
      }

      try {
        setError(null);
        setUser(await authService.syncBackendUser(nextUser));
      } catch (err) {
        setError(getApiErrorMessage(err));
        setUser(null);
      } finally {
        setInitializing(false);
      }
    });

    return unsubscribe;
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      setError(null);
      setLoading(true);
      const nextUser = await authService.login(email, password);
      setUser(nextUser);
      return nextUser;
    } catch (err) {
      setError(getApiErrorMessage(err));
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (name: string, email: string, password: string) => {
    try {
      setError(null);
      setLoading(true);
      const nextUser = await authService.register(name, email, password);
      setUser(nextUser);
      return nextUser;
    } catch (err) {
      setError(getApiErrorMessage(err));
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      await authService.logout();
      setUser(null);
    } catch (err) {
      setError(getApiErrorMessage(err));
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      error,
      firebaseUser,
      initializing,
      isAuthenticated: Boolean(firebaseUser && user),
      loading,
      login,
      logout,
      register,
      user,
    }),
    [error, firebaseUser, initializing, loading, login, logout, register, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
