import React, { createContext, useContext, useEffect, useState } from 'react';
import { AuthService } from '../services/auth/AuthService';
import { setAuthExpiredHandler } from '../services/api/client';
import { hasPendingLegacy, flushLegacyOnLogin } from '../services/db/migrations';

interface AuthState {
  userId: string | null;
  email: string | null;
  isReady: boolean;
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    userId: null,
    email: null,
    isReady: false,
  });

  useEffect(() => {
    AuthService.current().then((session) => {
      setState({
        userId: session?.userId ?? null,
        email: session?.email ?? null,
        isReady: true,
      });
    });
    setAuthExpiredHandler(() => {
      AuthService.logout().then(() =>
        setState({ userId: null, email: null, isReady: true }),
      );
    });
  }, []);

  const applyAuth = (userId: string, email: string) => {
    if (hasPendingLegacy()) {
      try {
        flushLegacyOnLogin(userId);
      } catch (e) {
        console.warn('[Auth] legacy flush failed', e);
      }
    }
    setState({ userId, email, isReady: true });
  };

  const login = async (email: string, password: string) => {
    const user = await AuthService.login(email, password);
    applyAuth(user.id, user.email);
  };

  const register = async (email: string, password: string) => {
    const user = await AuthService.register(email, password);
    applyAuth(user.id, user.email);
  };

  const logout = async () => {
    await AuthService.logout();
    setState({ userId: null, email: null, isReady: true });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth outside AuthProvider');
  return ctx;
};
