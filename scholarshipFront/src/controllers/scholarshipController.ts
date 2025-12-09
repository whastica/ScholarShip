import { scholarshipService } from '../services/scholarshipService';
import type { Scholarship, ScholarshipFilters } from '../interfaces';

export const scholarshipController = {
  async fetchAllScholarships(): Promise<Scholarship[]> {
    try {
      return await scholarshipService.getAllScholarships();
    } catch (error) {
      console.error('Error fetching scholarships:', error);
      throw new Error('Failed to load scholarships');
    }
  },

  async fetchScholarshipDetails(id: string): Promise<Scholarship | null> {
    try {
      return await scholarshipService.getScholarshipById(id);
    } catch (error) {
      console.error('Error fetching scholarship details:', error);
      throw new Error('Failed to load scholarship details');
    }
  },

  async fetchFilteredScholarships(filters: ScholarshipFilters): Promise<Scholarship[]> {
    try {
      return await scholarshipService.getFilteredScholarships(filters);
    } catch (error) {
      console.error('Error filtering scholarships:', error);
      throw new Error('Failed to filter scholarships');
    }
  },

  async fetchRecommendedScholarships(studentId: string): Promise<Scholarship[]> {
    try {
      return await scholarshipService.getRecommendedScholarships(studentId);
    } catch (error) {
      console.error('Error fetching recommended scholarships:', error);
      throw new Error('Failed to load recommendations');
    }
  },
};