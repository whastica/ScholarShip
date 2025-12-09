import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Avatar } from '../common/Avatar';
import type { Student } from '../../interfaces';

interface Props {
  student: Student;
  onEdit: () => void;
}

export const ProfileCard: React.FC<Props> = ({ student, onEdit }) => {
  return (
    <Card className="mb-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
          <Avatar
            src={student.profileImage}
            size="xl"
            fallbackText={`${student.firstName[0]}${student.lastName[0]}`}
          />

          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {student.firstName} {student.lastName}
            </h2>
            <p className="text-gray-600">{student.email}</p>
            <p className="text-sm text-gray-500 mt-1">
              {student.city}, {student.country}
            </p>
          </div>
        </div>

        <Button onClick={onEdit}>
          Edit Profile
          <ArrowRight size={16} className="ml-2" />
        </Button>
      </div>
    </Card>
  );
};
