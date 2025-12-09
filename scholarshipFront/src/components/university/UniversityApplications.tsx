import { FileText } from "lucide-react";
import { Card } from "../common/Card";
import type { UniversityApplication, ApplicationStatus } from "../../types/scholarship";

interface UniversityApplicationsProps {
  applications: UniversityApplication[];
  loading: boolean;
}

export const UniversityApplications = ({
  applications,
  loading,
}: UniversityApplicationsProps) => {
  const getStatusColor = (status: ApplicationStatus) => {
    const colors: Record<ApplicationStatus, string> = {
      pending: "bg-yellow-100 text-yellow-800",
      "under-review": "bg-blue-100 text-blue-800",
      accepted: "bg-green-100 text-green-800",
      rejected: "bg-red-100 text-red-800",
    };

    return colors[status];
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Recent Applications
      </h2>

      {loading ? (
        <Card>
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        </Card>
      ) : applications.length === 0 ? (
        <Card>
          <div className="text-center py-8">
            <FileText size={48} className="mx-auto text-gray-400 mb-2" />
            <p className="text-gray-600">No applications yet</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <Card key={app.id} hover>
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">
                    {app.studentName}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {app.scholarshipTitle}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                    app.status
                  )}`}
                >
                  {app.status}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">
                  Applied: {app.appliedAt}
                </span>
                <span className="text-primary-600 font-semibold">
                  GPA: {app.gpa}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};