import React, { createContext, useState, useEffect } from 'react';
import { authController } from '../controllers/authController';
import type { Student, University, LoginCredentials } from '../interfaces';

interface AuthContextType {
  user: Student | University | null;
  userType: 'student' | 'university' | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Student | University | null>(null);
  const [userType, setUserType] = useState<'student' | 'university' | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const authData = await authController.checkAuth();
        if (authData) {
          setUser(authData.user);
          setUserType(authData.userType);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    try {
      const response = await authController.handleLogin(credentials);
      setUser(response.user);
      setUserType(response.userType);
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      await authController.handleLogout();
      setUser(null);
      setUserType(null);
    } catch (error) {
      console.error('Logout failed:', error);
      throw error;
    }
  };

  const value = {
    user,
    userType,
    isAuthenticated: !!user,
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};