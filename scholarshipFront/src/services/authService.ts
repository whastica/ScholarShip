
import type { AuthResponse, LoginCredentials, Student, University } from '../interfaces';

// Mock data
const mockStudent: Student = {
  id: 'student-1',
  email: 'john.doe@student.com',
  firstName: 'John',
  lastName: 'Doe',
  dateOfBirth: '2002-05-15',
  country: 'Colombia',
  city: 'Popayán',
  phone: '+57 300 123 4567',
  profileImage: 'https://i.pravatar.cc/300?img=12',
  bio: 'Computer Science student passionate about AI and Machine Learning',
  gpa: 3.8,
  maxGPA: 4.0,
  createdAt: '2024-01-15',
  achievements: [],
  projects: [],
  certifications: [],
};

const mockUniversity: University = {
  id: 'uni-1',
  name: 'Universidad del Cauca',
  email: 'contact@unicauca.edu.co',
  country: 'Colombia',
  city: 'Popayán',
  website: 'https://unicauca.edu.co',
  logo: 'https://via.placeholder.com/150',
  description: 'Leading university in Colombia',
  ranking: 15,
  createdAt: '2024-01-01',
};

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Mock validation
    if (credentials.email && credentials.password) {
      if (credentials.userType === 'student') {
        return {
          token: 'mock-student-token-123',
          user: mockStudent,
          userType: 'student',
        };
      } else {
        return {
          token: 'mock-university-token-456',
          user: mockUniversity,
          userType: 'university',
        };
      }
    }

    throw new Error('Invalid credentials');
  },

  async logout(): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300));
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_type');
    localStorage.removeItem('user_data');
  },

  async getCurrentUser(): Promise<AuthResponse | null> {
    const token = localStorage.getItem('auth_token');
    const userType = localStorage.getItem('user_type') as 'student' | 'university' | null;
    const userData = localStorage.getItem('user_data');

    if (!token || !userType || !userData) {
      return null;
    }

    return {
      token,
      userType,
      user: JSON.parse(userData),
    };
  },

  saveAuthData(authResponse: AuthResponse): void {
    localStorage.setItem('auth_token', authResponse.token);
    localStorage.setItem('user_type', authResponse.userType);
    localStorage.setItem('user_data', JSON.stringify(authResponse.user));
  },
};