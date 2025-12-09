import React, { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { universityService } from "../services/universityService";
import type {
  University,
  Student,
  ApplicationSummary,
} from "../interfaces";
import { UniversityHeader } from "../components/university/UniversityHeader";
import { UniversityInfoCard } from "../components/university/UniversityInfoCard";
import { UniversityStatsGrid } from "../components/university/UniversityStatsGrid";
import { UniversityApplications } from "../components/university/UniversityApplications";
import { UniversityStudents } from "../components/university/UniversityStudents";
import { UniversityQuickActions } from "../components/university/UniversityQuickActions";

export const UniversityDashboard: React.FC = () => {
  const { user } = useAuth();
  const university = user as University;

  const [students, setStudents] = useState<Student[]>([]);
  const [applications, setApplications] = useState<ApplicationSummary[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentsData, applicationsData] = await Promise.all([
          universityService.getOutstandingStudents(university.id),
          universityService.getApplications(university.id),
        ]);

        setStudents(studentsData);
        setApplications(applicationsData);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [university.id]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <UniversityHeader university={university} />

        <UniversityInfoCard university={university} />

        <UniversityStatsGrid
          applications={applications}
          students={students}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <UniversityApplications
            applications={applications}
            loading={loading}
          />
          <UniversityStudents students={students} loading={loading} />
        </div>

        <UniversityQuickActions />
      </div>
    </div>
  );
};
