import { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext.js';
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from '../api/auth.js';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadUser = async () => {
      try {
        const res = await getCurrentUser();
        if (isMounted) {
          setUser(res.data?.user ?? null);
        }
      } catch {
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadUser();

    return () => {
      isMounted = false;
    };
  }, []);

  const register = async (userData) => {
    return registerUser(userData);
  };

  const login = async (credentials) => {
    const res = await loginUser(credentials);
    setUser(res.data?.user ?? null);
    return res;
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
