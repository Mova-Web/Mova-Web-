import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import * as authApi from '../api/auth.api';
import { setAccessToken, setUnauthorizedHandler } from '../api/axiosClient';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // customer
  const [admin, setAdmin] = useState(null); // admin
  const [loading, setLoading] = useState(true);

  const clearSession = useCallback(() => {
    setAccessToken(null);
    setUser(null);
    setAdmin(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(clearSession);
  }, [clearSession]);

  // On first load, attempt a silent refresh so a page reload keeps the session alive
  // (the refresh token lives in an httpOnly cookie, not accessible to JS).
  useEffect(() => {
    const bootstrap = async () => {
      try {
        const { data } = await authApi.refreshSession();
        setAccessToken(data.data.accessToken);
        const me = await authApi.getMe();
        // /me returns either a customer or an admin record; only admins have a `role` field.
        if (me.data.data.role) {
          setAdmin(me.data.data);
        } else {
          setUser(me.data.data);
        }
      } catch (err) {
        clearSession();
      } finally {
        setLoading(false);
      }
    };
    bootstrap();
  }, [clearSession]);

  const login = async (payload) => {
    const { data } = await authApi.loginCustomer(payload);
    setAccessToken(data.data.accessToken);
    setUser(data.data.user);
    setAdmin(null);
    return data.data.user;
  };

  const register = async (payload) => {
    await authApi.registerCustomer(payload);
    return login({ email: payload.email, password: payload.password });
  };

  const adminLogin = async (payload) => {
    const { data } = await authApi.loginAdmin(payload);
    setAccessToken(data.data.accessToken);
    setAdmin(data.data.admin);
    setUser(null);
    return data.data.admin;
  };

  const logout = async () => {
    try {
      await authApi.logoutSession();
    } finally {
      clearSession();
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, admin, loading, login, register, adminLogin, logout, isAuthenticated: !!user, isAdmin: !!admin }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
