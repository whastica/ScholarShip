import type { University, Student, ApplicationSummary } from '../interfaces';

const mockUniversities: University[] = [
  {
    id: 'uni-1',
    name: 'Tech University',
    email: 'scholarships@techuni.edu',
    country: 'United States',
    city: 'Boston',
    website: 'https://techuni.edu',
    logo: 'https://via.placeholder.com/150',
    description: 'Leading technology university focused on innovation and research',
    ranking: 15,
    createdAt: '2024-01-01',
  },
  {
    id: 'uni-2',
    name: 'Global Business School',
    email: 'admissions@gbs.edu',
    country: 'United Kingdom',
    city: 'London',
    website: 'https://gbs.edu',
    logo: 'https://via.placeholder.com/150',
    description: 'Premier business school with global recognition',
    ranking: 8,
    createdAt: '2024-01-01',
  },
];

const mockOutstandingStudents: Student[] = [
  {
    id: 'student-1',
    email: 'john.doe@student.com',
    firstName: 'John',
    lastName: 'Doe',
    dateOfBirth: '2002-05-15',
    country: 'Colombia',
    city: 'Popayán',
    phone: '+57 300 123 4567',
    profileImage: 'https://i.pravatar.cc/300?img=12',
    bio: 'Computer Science student',
    gpa: 3.85,
    maxGPA: 4.0,
    createdAt: '2024-01-15',
    achievements: [],
    projects: [],
    certifications: [],
  },
  {
    id: 'student-2',
    email: 'maria.garcia@student.com',
    firstName: 'Maria',
    lastName: 'Garcia',
    dateOfBirth: '2001-08-20',
    country: 'Mexico',
    city: 'Mexico City',
    phone: '+52 55 1234 5678',
    profileImage: 'https://i.pravatar.cc/300?img=45',
    bio: 'Engineering student',
    gpa: 3.92,
    maxGPA: 4.0,
    createdAt: '2024-01-10',
    achievements: [],
    projects: [],
    certifications: [],
  },
];

export const universityService = {
  async getUniversityById(id: string): Promise<University | null> {
    await new Promise(resolve => setTimeout(resolve, 400));
    return mockUniversities.find(u => u.id === id) || null;
  },

  async getAllUniversities(): Promise<University[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockUniversities;
  },

  async getOutstandingStudents(universityId: string): Promise<Student[]> {
    await new Promise(resolve => setTimeout(resolve, 600));
    // TODO: Filtrar estudiantes por universityId cuando se conecte a la API real
    console.log('Fetching students for university:', universityId);
    return mockOutstandingStudents;
  },

  async getApplications(universityId: string): Promise<ApplicationSummary[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    // TODO: Filtrar aplicaciones por universityId cuando se conecte a la API real
    console.log('Fetching applications for university:', universityId);
    return [
      {
        id: 'app-1',
        studentName: 'John Doe',
        scholarshipTitle: 'Excellence in Computer Science',
        status: 'under-review',
        appliedAt: '2024-11-20',
        gpa: 3.85,
      },
      {
        id: 'app-2',
        studentName: 'Maria Garcia',
        scholarshipTitle: 'STEM Women Excellence',
        status: 'pending',
        appliedAt: '2024-11-22',
        gpa: 3.92,
      },
    ];
  },
};