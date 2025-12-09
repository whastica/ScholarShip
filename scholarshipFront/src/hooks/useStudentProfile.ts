import { useState, useEffect } from 'react';
import { studentController } from '../controllers/studentController';
import type { Student } from '../interfaces';

export const useStudentProfile = (studentId: string | null) => {
  const [profile, setProfile] = useState<Student | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!studentId) {
      setLoading(false);
      return;
    }

    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await studentController.fetchStudentProfile(studentId);
        setProfile(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [studentId]);

  const refreshProfile = async () => {
    if (!studentId) return;
    
    try {
      setLoading(true);
      const data = await studentController.fetchStudentProfile(studentId);
      setProfile(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to refresh profile');
    } finally {
      setLoading(false);
    }
  };

  return { profile, loading, error, refreshProfile };
};