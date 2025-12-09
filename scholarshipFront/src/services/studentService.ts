import type { Student, Achievement, Project, Certification } from '../interfaces';

// Mock student profile con datos completos
const mockStudentProfile: Student = {
  id: 'student-1',
  email: 'john.doe@student.com',
  firstName: 'John',
  lastName: 'Doe',
  dateOfBirth: '2002-05-15',
  country: 'Colombia',
  city: 'Popayán',
  phone: '+57 300 123 4567',
  profileImage: 'https://i.pravatar.cc/300?img=12',
  bio: 'Computer Science student passionate about AI and Machine Learning. Experienced in full-stack development with a focus on creating innovative solutions. Active member of the university coding club and volunteer coding instructor.',
  gpa: 3.85,
  maxGPA: 4.0,
  createdAt: '2024-01-15',
  achievements: [
    {
      id: 'ach-1',
      title: 'Dean\'s List - Academic Excellence',
      description: 'Recognized for outstanding academic performance with a GPA above 3.7 for three consecutive semesters. Maintained highest grades in Computer Science department.',
      date: '2024-05-20',
      category: 'academic',
    },
    {
      id: 'ach-2',
      title: 'National Tech Hackathon - First Place',
      description: 'Led a team of 4 developers to win first place in the National Tech Innovation Hackathon 2024. Developed an AI-powered healthcare solution that improves patient diagnosis accuracy.',
      date: '2024-03-15',
      category: 'leadership',
    },
    {
      id: 'ach-3',
      title: 'Community Service Award',
      description: 'Completed 200+ hours of volunteer work teaching coding and computer literacy to underprivileged youth in rural communities. Established a sustainable coding education program.',
      date: '2023-12-10',
      category: 'community',
    },
    {
      id: 'ach-4',
      title: 'Research Paper Published',
      description: 'Co-authored research paper on "Machine Learning Applications in Healthcare" published in the International Journal of Computer Science.',
      date: '2024-02-28',
      category: 'academic',
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'AI-Powered Study Assistant',
      description: 'Developed a comprehensive machine learning model to help students optimize their study schedules based on learning patterns, performance data, and cognitive science principles. Includes personalized recommendations and progress tracking.',
      technologies: ['Python', 'TensorFlow', 'React', 'Node.js', 'MongoDB', 'Docker'],
      startDate: '2024-01-10',
      endDate: '2024-05-20',
      url: 'https://github.com/johndoe/study-assistant',
      imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400',
    },
    {
      id: 'proj-2',
      title: 'Campus Navigation App with AR',
      description: 'Mobile application for campus navigation using Augmented Reality technology. Features real-time directions, building information, event locations, and accessibility routes. Won Best Mobile App award at university tech fair.',
      technologies: ['React Native', 'ARKit', 'Firebase', 'Google Maps API', 'TypeScript'],
      startDate: '2023-09-01',
      endDate: '2023-12-15',
      url: 'https://github.com/johndoe/campus-nav',
      imageUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400',
    },
    {
      id: 'proj-3',
      title: 'E-Learning Platform for Rural Schools',
      description: 'Designed and developed a comprehensive e-learning platform tailored for schools with limited internet connectivity. Features offline content access, progress tracking, and gamification elements.',
      technologies: ['Vue.js', 'Laravel', 'MySQL', 'PWA', 'Service Workers'],
      startDate: '2023-06-01',
      endDate: '2024-01-30',
      url: 'https://github.com/johndoe/rural-elearning',
      imageUrl: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400',
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      title: 'AWS Certified Developer - Associate',
      issuer: 'Amazon Web Services',
      date: '2024-02-28',
      credentialId: 'AWS-DEV-2024-1234',
      url: 'https://aws.amazon.com/certification/',
    },
    {
      id: 'cert-2',
      title: 'Google Cloud Professional Cloud Architect',
      issuer: 'Google Cloud',
      date: '2023-11-15',
      credentialId: 'GCP-PRO-2023-5678',
      url: 'https://cloud.google.com/certification',
    },
    {
      id: 'cert-3',
      title: 'Machine Learning Specialization',
      issuer: 'Stanford University - Coursera',
      date: '2023-08-20',
      credentialId: 'COURSERA-ML-9012',
      url: 'https://coursera.org/verify/specialization/ML9012',
    },
    {
      id: 'cert-4',
      title: 'Full Stack Web Development',
      issuer: 'freeCodeCamp',
      date: '2023-05-10',
      credentialId: 'FCC-FULLSTACK-3456',
      url: 'https://freecodecamp.org/certification/johndoe/full-stack',
    },
  ],
};

// Store en memoria para simular persistencia durante la sesión
let currentStudentProfile: Student = JSON.parse(JSON.stringify(mockStudentProfile));

export const studentService = {
  /**
   * Obtener perfil completo del estudiante
   */
  async getProfile(studentId: string): Promise<Student> {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Intentar obtener del localStorage primero
    const storedProfile = localStorage.getItem(`student_profile_${studentId}`);
    if (storedProfile) {
      try {
        return JSON.parse(storedProfile);
      } catch (error) {
        console.error('Error parsing stored profile:', error);
      }
    }
    
    // Devolver perfil mock actualizado
    return JSON.parse(JSON.stringify(currentStudentProfile));
  },

  /**
   * Actualizar perfil del estudiante
   */
  async updateProfile(studentId: string, updates: Partial<Student>): Promise<Student> {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    // Actualizar perfil en memoria
    currentStudentProfile = {
      ...currentStudentProfile,
      ...updates,
      id: studentId, // Preservar ID
      achievements: updates.achievements || currentStudentProfile.achievements,
      projects: updates.projects || currentStudentProfile.projects,
      certifications: updates.certifications || currentStudentProfile.certifications,
    };
    
    // Guardar en localStorage
    localStorage.setItem(`student_profile_${studentId}`, JSON.stringify(currentStudentProfile));
    
    return JSON.parse(JSON.stringify(currentStudentProfile));
  },

  /**
   * Agregar un achievement
   */
  async addAchievement(studentId: string, achievement: Omit<Achievement, 'id'>): Promise<Achievement> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const newAchievement: Achievement = {
      id: `ach-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      ...achievement,
    };
    
    currentStudentProfile.achievements = [
      ...currentStudentProfile.achievements,
      newAchievement,
    ];
    
    // Actualizar localStorage
    localStorage.setItem(`student_profile_${studentId}`, JSON.stringify(currentStudentProfile));
    
    return newAchievement;
  },

  /**
   * Actualizar un achievement existente
   */
  async updateAchievement(
    studentId: string, 
    achievementId: string, 
    updates: Partial<Achievement>
  ): Promise<Achievement> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const achievementIndex = currentStudentProfile.achievements.findIndex(
      a => a.id === achievementId
    );
    
    if (achievementIndex === -1) {
      throw new Error('Achievement not found');
    }
    
    const updatedAchievement = {
      ...currentStudentProfile.achievements[achievementIndex],
      ...updates,
      id: achievementId, // Preservar ID
    };
    
    currentStudentProfile.achievements[achievementIndex] = updatedAchievement;
    
    // Actualizar localStorage
    localStorage.setItem(`student_profile_${studentId}`, JSON.stringify(currentStudentProfile));
    
    return updatedAchievement;
  },

  /**
   * Eliminar un achievement
   */
  async deleteAchievement(studentId: string, achievementId: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    currentStudentProfile.achievements = currentStudentProfile.achievements.filter(
      a => a.id !== achievementId
    );
    
    // Actualizar localStorage
    localStorage.setItem(`student_profile_${studentId}`, JSON.stringify(currentStudentProfile));
  },

  /**
   * Agregar un proyecto
   */
  async addProject(studentId: string, project: Omit<Project, 'id'>): Promise<Project> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const newProject: Project = {
      id: `proj-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      ...project,
    };
    
    currentStudentProfile.projects = [
      ...currentStudentProfile.projects,
      newProject,
    ];
    
    // Actualizar localStorage
    localStorage.setItem(`student_profile_${studentId}`, JSON.stringify(currentStudentProfile));
    
    return newProject;
  },

  /**
   * Actualizar un proyecto existente
   */
  async updateProject(
    studentId: string, 
    projectId: string, 
    updates: Partial<Project>
  ): Promise<Project> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const projectIndex = currentStudentProfile.projects.findIndex(
      p => p.id === projectId
    );
    
    if (projectIndex === -1) {
      throw new Error('Project not found');
    }
    
    const updatedProject = {
      ...currentStudentProfile.projects[projectIndex],
      ...updates,
      id: projectId, // Preservar ID
    };
    
    currentStudentProfile.projects[projectIndex] = updatedProject;
    
    // Actualizar localStorage
    localStorage.setItem(`student_profile_${studentId}`, JSON.stringify(currentStudentProfile));
    
    return updatedProject;
  },

  /**
   * Eliminar un proyecto
   */
  async deleteProject(studentId: string, projectId: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    currentStudentProfile.projects = currentStudentProfile.projects.filter(
      p => p.id !== projectId
    );
    
    // Actualizar localStorage
    localStorage.setItem(`student_profile_${studentId}`, JSON.stringify(currentStudentProfile));
  },

  /**
   * Agregar una certificación
   */
  async addCertification(
    studentId: string, 
    certification: Omit<Certification, 'id'>
  ): Promise<Certification> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const newCertification: Certification = {
      id: `cert-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      ...certification,
    };
    
    currentStudentProfile.certifications = [
      ...currentStudentProfile.certifications,
      newCertification,
    ];
    
    // Actualizar localStorage
    localStorage.setItem(`student_profile_${studentId}`, JSON.stringify(currentStudentProfile));
    
    return newCertification;
  },

  /**
   * Actualizar una certificación existente
   */
  async updateCertification(
    studentId: string, 
    certId: string, 
    updates: Partial<Certification>
  ): Promise<Certification> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const certIndex = currentStudentProfile.certifications.findIndex(
      c => c.id === certId
    );
    
    if (certIndex === -1) {
      throw new Error('Certification not found');
    }
    
    const updatedCertification = {
      ...currentStudentProfile.certifications[certIndex],
      ...updates,
      id: certId, // Preservar ID
    };
    
    currentStudentProfile.certifications[certIndex] = updatedCertification;
    
    // Actualizar localStorage
    localStorage.setItem(`student_profile_${studentId}`, JSON.stringify(currentStudentProfile));
    
    return updatedCertification;
  },

  /**
   * Eliminar una certificación
   */
  async deleteCertification(studentId: string, certId: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    currentStudentProfile.certifications = currentStudentProfile.certifications.filter(
      c => c.id !== certId
    );
    
    // Actualizar localStorage
    localStorage.setItem(`student_profile_${studentId}`, JSON.stringify(currentStudentProfile));
  },

  /**
   * Resetear perfil a valores iniciales (útil para testing)
   */
  async resetProfile(studentId: string): Promise<Student> {
    currentStudentProfile = JSON.parse(JSON.stringify(mockStudentProfile));
    localStorage.removeItem(`student_profile_${studentId}`);
    return currentStudentProfile;
  },
};