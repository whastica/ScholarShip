import { Users } from "lucide-react";
import { Card } from "../common/Card";
import { Avatar } from "../common/Avatar";
import type { UniversityStudent } from "../../types/scholarship"

interface UniversityStudentsProps {
  students: UniversityStudent[];
  loading: boolean;
}

export const UniversityStudents = ({
  students,
  loading,
}: UniversityStudentsProps) => (
  <div>
    <h2 className="text-2xl font-bold text-gray-900 mb-4">
      Outstanding Students
    </h2>

    {loading ? (
      <Card>
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      </Card>
    ) : students.length === 0 ? (
      <Card>
        <div className="text-center py-8">
          <Users size={48} className="mx-auto text-gray-400 mb-2" />
          <p className="text-gray-600">No students to display</p>
        </div>
      </Card>
    ) : (
      <div className="space-y-4">
        {students.map((student) => (
          <Card key={student.id} hover className="cursor-pointer">
            <div className="flex items-center space-x-4">
              <Avatar
                src={student.profileImage}
                size="md"
                fallbackText={`${student.firstName[0]}${student.lastName[0]}`}
              />

              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">
                  {student.firstName} {student.lastName}
                </h3>
                <p className="text-sm text-gray-600">
                  {student.city}, {student.country}
                </p>
              </div>

              <div className="text-right">
                <div className="text-sm font-semibold text-primary-600">
                  GPA: {student.gpa}
                </div>
                <div className="text-xs text-gray-500">
                  / {student.maxGPA}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    )}
  </div>
);
