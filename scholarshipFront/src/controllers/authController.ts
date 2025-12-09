import { authService } from '../services/authService';
import type { LoginCredentials, AuthResponse } from '../interfaces';

export const authController = {
  async handleLogin(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await authService.login(credentials);
      authService.saveAuthData(response);
      return response;
    } catch (error) {
      console.error('Login error:', error);
      throw new Error('Failed to login. Please check your credentials.');
    }
  },

  async handleLogout(): Promise<void> {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
      throw new Error('Failed to logout.');
    }
  },

  async checkAuth(): Promise<AuthResponse | null> {
    try {
      return await authService.getCurrentUser();
    } catch (error) {
      console.error('Auth check error:', error);
      return null;
    }
  },
};