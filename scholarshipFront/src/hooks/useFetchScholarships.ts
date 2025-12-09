import { useState, useEffect } from 'react';
import { scholarshipController } from '../controllers/scholarshipController';
import type { Scholarship, ScholarshipFilters } from '../interfaces';

export const useFetchScholarships = (filters?: ScholarshipFilters) => {
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchScholarships = async () => {
      try {
        setLoading(true);
        setError(null);
        
        let data: Scholarship[];
        
        // Si hay filtros definidos y tienen al menos una propiedad con valor
        if (filters && Object.values(filters).some(value => value !== undefined && value !== '')) {
          data = await scholarshipController.fetchFilteredScholarships(filters);
        } else {
          data = await scholarshipController.fetchAllScholarships();
        }
        
        setScholarships(data);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'An error occurred while fetching scholarships';
        setError(errorMessage);
        console.error('Error fetching scholarships:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchScholarships();
  }, [filters ? JSON.stringify(filters) : '']);

  return { scholarships, loading, error };
};