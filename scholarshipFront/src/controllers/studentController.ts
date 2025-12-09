import { studentService } from '../services/studentService';
import type { Student, Achievement, Project, Certification } from '../interfaces';

export const studentController = {
  /**
   * Obtener perfil completo de estudiante
   */
  async fetchStudentProfile(studentId: string): Promise<Student> {
    try {
      const profile = await studentService.getProfile(studentId);
      return profile;
    } catch (error) {
      console.error('Error fetching student profile:', error);
      throw new Error('Failed to load student profile. Please try again.');
    }
  },

  /**
   * Actualizar perfil de estudiante
   */
  async updateStudentProfile(studentId: string, updates: Partial<Student>): Promise<Student> {
    try {
      // Validaciones básicas
      if (updates.email && !this.isValidEmail(updates.email)) {
        throw new Error('Invalid email format');
      }

      if (updates.gpa !== undefined && (updates.gpa < 0 || updates.gpa > 4)) {
        throw new Error('GPA must be between 0 and 4');
      }

      const updatedProfile = await studentService.updateProfile(studentId, updates);
      
      // Actualizar localStorage si es necesario
      const storedUser = localStorage.getItem('user_data');
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        localStorage.setItem('user_data', JSON.stringify({ ...userData, ...updates }));
      }

      return updatedProfile;
    } catch (error) {
      console.error('Error updating profile:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to update profile. Please try again.');
    }
  },

  /**
   * Crear nuevo achievement
   */
  async createAchievement(studentId: string, achievement: Omit<Achievement, 'id'>): Promise<Achievement> {
    try {
      // Validar datos
      if (!achievement.title || achievement.title.trim() === '') {
        throw new Error('Achievement title is required');
      }

      if (!achievement.description || achievement.description.trim() === '') {
        throw new Error('Achievement description is required');
      }

      if (!achievement.date) {
        throw new Error('Achievement date is required');
      }

      const newAchievement = await studentService.addAchievement(studentId, achievement);
      return newAchievement;
    } catch (error) {
      console.error('Error creating achievement:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to add achievement. Please try again.');
    }
  },

  /**
   * Actualizar achievement existente
   */
  async modifyAchievement(
    studentId: string, 
    achievementId: string, 
    updates: Partial<Achievement>
  ): Promise<Achievement> {
    try {
      if (updates.title !== undefined && updates.title.trim() === '') {
        throw new Error('Achievement title cannot be empty');
      }

      const updatedAchievement = await studentService.updateAchievement(studentId, achievementId, updates);
      return updatedAchievement;
    } catch (error) {
      console.error('Error updating achievement:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to update achievement. Please try again.');
    }
  },

  /**
   * Eliminar achievement
   */
  async removeAchievement(studentId: string, achievementId: string): Promise<void> {
    try {
      await studentService.deleteAchievement(studentId, achievementId);
    } catch (error) {
      console.error('Error deleting achievement:', error);
      throw new Error('Failed to delete achievement. Please try again.');
    }
  },

  /**
   * Crear nuevo proyecto
   */
  async createProject(studentId: string, project: Omit<Project, 'id'>): Promise<Project> {
    try {
      // Validar datos
      if (!project.title || project.title.trim() === '') {
        throw new Error('Project title is required');
      }

      if (!project.description || project.description.trim() === '') {
        throw new Error('Project description is required');
      }

      if (!project.startDate) {
        throw new Error('Project start date is required');
      }

      // Validar que la fecha de fin sea posterior a la de inicio
      if (project.endDate && project.startDate) {
        const start = new Date(project.startDate);
        const end = new Date(project.endDate);
        if (end < start) {
          throw new Error('End date must be after start date');
        }
      }

      const newProject = await studentService.addProject(studentId, project);
      return newProject;
    } catch (error) {
      console.error('Error creating project:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to add project. Please try again.');
    }
  },

  /**
   * Actualizar proyecto existente
   */
  async modifyProject(
    studentId: string, 
    projectId: string, 
    updates: Partial<Project>
  ): Promise<Project> {
    try {
      if (updates.title !== undefined && updates.title.trim() === '') {
        throw new Error('Project title cannot be empty');
      }

      const updatedProject = await studentService.updateProject(studentId, projectId, updates);
      return updatedProject;
    } catch (error) {
      console.error('Error updating project:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to update project. Please try again.');
    }
  },

  /**
   * Eliminar proyecto
   */
  async removeProject(studentId: string, projectId: string): Promise<void> {
    try {
      await studentService.deleteProject(studentId, projectId);
    } catch (error) {
      console.error('Error deleting project:', error);
      throw new Error('Failed to delete project. Please try again.');
    }
  },

  /**
   * Crear nueva certificación
   */
  async createCertification(
    studentId: string, 
    certification: Omit<Certification, 'id'>
  ): Promise<Certification> {
    try {
      // Validar datos
      if (!certification.title || certification.title.trim() === '') {
        throw new Error('Certification title is required');
      }

      if (!certification.issuer || certification.issuer.trim() === '') {
        throw new Error('Certification issuer is required');
      }

      if (!certification.date) {
        throw new Error('Certification date is required');
      }

      const newCert = await studentService.addCertification(studentId, certification);
      return newCert;
    } catch (error) {
      console.error('Error creating certification:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to add certification. Please try again.');
    }
  },

  /**
   * Actualizar certificación existente
   */
  async modifyCertification(
    studentId: string, 
    certId: string, 
    updates: Partial<Certification>
  ): Promise<Certification> {
    try {
      if (updates.title !== undefined && updates.title.trim() === '') {
        throw new Error('Certification title cannot be empty');
      }

      const updatedCert = await studentService.updateCertification(studentId, certId, updates);
      return updatedCert;
    } catch (error) {
      console.error('Error updating certification:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to update certification. Please try again.');
    }
  },

  /**
   * Eliminar certificación
   */
  async removeCertification(studentId: string, certId: string): Promise<void> {
    try {
      await studentService.deleteCertification(studentId, certId);
    } catch (error) {
      console.error('Error deleting certification:', error);
      throw new Error('Failed to delete certification. Please try again.');
    }
  },

  /**
   * Utilidad: Validar formato de email
   */
  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Utilidad: Calcular completitud del perfil
   */
  calculateProfileCompleteness(student: Student): number {
    let completeness = 0;
    const totalFields = 10;

    // Información básica (30%)
    if (student.firstName && student.lastName) completeness += 1;
    if (student.email) completeness += 1;
    if (student.phone) completeness += 1;
    if (student.bio && student.bio.length > 20) completeness += 1;

    // GPA (10%)
    if (student.gpa > 0) completeness += 1;

    // Achievements (20%)
    if (student.achievements && student.achievements.length > 0) completeness += 1;
    if (student.achievements && student.achievements.length >= 3) completeness += 1;

    // Projects (20%)
    if (student.projects && student.projects.length > 0) completeness += 1;

    // Certifications (20%)
    if (student.certifications && student.certifications.length > 0) completeness += 1;

    // Profile image (10%)
    if (student.profileImage) completeness += 1;

    return Math.round((completeness / totalFields) * 100);
  },
};