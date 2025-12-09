import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, BookOpen, User as UserIcon } from 'lucide-react';

import { useAuth } from '../hooks/useAuth';
import { scholarshipController } from '../controllers/scholarshipController';

import { ProfileCard } from '../components/student/ProfileCard';
import { StatsGrid } from '../components/student/StatsGrid';
import { ProfileCompleteness } from '../components/student/ProfileCompleteness';
import { RecommendedList } from '../components/student/RecommendedList';
import { QuickActionCard } from '../components/student/QuickActionCard';

import type { Scholarship, Student } from '../interfaces';

export const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const student = user as Student;
  const navigate = useNavigate();

  const [recommendedScholarships, setRecommendedScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRecommendations = async () => {
      try {
        const res = await scholarshipController.fetchRecommendedScholarships(student.id);
        setRecommendedScholarships(res);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    loadRecommendations();
  }, [student.id]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {student.firstName}!
        </h1>
        <p className="text-gray-600 mb-8">Here's your scholarship overview</p>

        <ProfileCard student={student} onEdit={() => navigate('/profile')} />

        <StatsGrid student={student} onClickStats={() => navigate('/profile')} />

        <ProfileCompleteness onEdit={() => navigate('/profile')} />

        <RecommendedList
          scholarships={recommendedScholarships}
          loading={loading}
          onViewAll={() => navigate('/scholarships')}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <QuickActionCard
            title="Browse Scholarships"
            icon={<Award size={32} />}
            description="Explore all opportunities"
            color="primary"
            onClick={() => navigate('/scholarships')}
          />
          <QuickActionCard
            title="Update Profile"
            icon={<UserIcon size={32} />}
            description="Keep your information updated"
            color="blue"
            onClick={() => navigate('/profile')}
          />
          <QuickActionCard
            title="Application Tips"
            icon={<BookOpen size={32} />}
            description="Learn how to stand out"
            color="green"
          />
        </div>
      </div>
    </div>
  );
};
