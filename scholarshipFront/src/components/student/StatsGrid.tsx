import React from 'react';
import { Card } from '../common/Card';
import { Award, TrendingUp, BookOpen, User } from 'lucide-react';
import type { Student } from '../../interfaces';

interface Props {
  student: Student;
  onClickStats: () => void;
}

export const StatsGrid: React.FC<Props> = ({ student, onClickStats }) => {
  const stats = [
    {
      icon: <Award size={24} />,
      label: 'GPA',
      value: `${student.gpa} / ${student.maxGPA}`,
      color: 'text-primary-600',
      bg: 'bg-primary-100',
    },
    {
      icon: <TrendingUp size={24} />,
      label: 'Achievements',
      value: student.achievements?.length || 0,
      color: 'text-green-600',
      bg: 'bg-green-100',
    },
    {
      icon: <BookOpen size={24} />,
      label: 'Projects',
      value: student.projects?.length || 0,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      icon: <User size={24} />,
      label: 'Certifications',
      value: student.certifications?.length || 0,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <Card
          key={index}
          hover
          className="cursor-pointer"
          onClick={onClickStats}
        >
          <div className="flex items-center">
            <div className={`${stat.bg} ${stat.color} p-3 rounded-lg mr-4`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm text-gray-600">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};
