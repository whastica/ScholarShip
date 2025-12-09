// Auth Interfaces
export interface AuthResponse {
  token: string;
  user: Student | University;
  userType: 'student' | 'university';
}

export interface LoginCredentials {
  email: string;
  password: string;
  userType: 'student' | 'university';
}

// Student Interfaces
export interface Student {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  country: string;
  city: string;
  phone: string;
  profileImage?: string;
  bio?: string;
  gpa: number;
  maxGPA: number;
  createdAt: string;
  achievements: Achievement[];
  projects: Project[];
  certifications: Certification[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  category: 'academic' | 'sports' | 'arts' | 'leadership' | 'community';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies?: string[];
  startDate: string;
  endDate?: string;
  url?: string;
  imageUrl?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  url?: string;
}

// University Interfaces
export interface University {
  id: string;
  name: string;
  email: string;
  country: string;
  city: string;
  website: string;
  logo?: string;
  description: string;
  ranking?: number;
  createdAt: string;
}

// Scholarship Interfaces
export interface Scholarship {
  id: string;
  universityId: string;
  university?: University;
  title: string;
  description: string;
  amount: number;
  currency: string;
  deadline: string;
  requirements: string[];
  benefits: string[];
  category: 'merit' | 'need-based' | 'sports' | 'arts' | 'research';
  level: 'undergraduate' | 'graduate' | 'phd';
  coverageType: 'full' | 'partial';
  numberOfAwards: number;
  eligibleCountries: string[];
  minGPA: number;
  fieldOfStudy?: string[];
  imageUrl?: string;
  createdAt: string;
}

export interface ScholarshipApplication {
  id: string;
  scholarshipId: string;
  studentId: string;
  status: 'pending' | 'under-review' | 'accepted' | 'rejected';
  appliedAt: string;
  documents: ApplicationDocument[];
}

export interface ApplicationDocument {
  id: string;
  name: string;
  type: string;
  url: string;
  uploadedAt: string;
}

// Filter Interfaces
export interface ScholarshipFilters {
  category?: string;
  level?: string;
  coverageType?: string;
  minAmount?: number;
  maxAmount?: number;
  country?: string;
  search?: string;
}

  // University Dashboard Interfaces
  export interface ApplicationSummary {
    id: string;
    studentName: string;
    scholarshipTitle: string;
    status: 'pending' | 'under-review' | 'accepted' | 'rejected';
    appliedAt: string;
    gpa: number;
  }

  export interface UniversityApplication {
  id: string;
  studentId: string;
  scholarshipId: string;

  studentName: string;
  scholarshipTitle: string;

  gpa: number;
  maxGpa?: number;

  appliedAt: string; // ISO date string

  status: "pending" | "under-review" | "accepted" | "rejected";
}

export interface ApplicationSummary {
  id: string;
  studentName: string;
  scholarshipTitle: string;

  gpa: number;
  appliedAt: string;

  status: "pending" | "under-review" | "accepted" | "rejected";
}