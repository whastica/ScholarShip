import { Award, Users, TrendingUp, FileText } from "lucide-react";
import { Card } from "../common/Card";
import type { UniversityApplication, UniversityStudent } from "../../types/scholarship"

interface UniversityStatsGridProps {
  applications: UniversityApplication[];
  students: UniversityStudent[];
}

export const UniversityStatsGrid = ({
  applications,
  students,
}: UniversityStatsGridProps) => {
  const stats = [
    {
      icon: <Award size={24} />,
      label: "Active Scholarships",
      value: "5", // Si más adelante quieres tiparlo dinámico, lo hacemos
      color: "text-primary-600",
      bg: "bg-primary-100",
    },
    {
      icon: <FileText size={24} />,
      label: "Total Applications",
      value: applications.length,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      icon: <TrendingUp size={24} />,
      label: "Under Review",
      value: applications.filter((a) => a.status === "under-review").length,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
    {
      icon: <Users size={24} />,
      label: "Outstanding Students",
      value: students.length,
      color: "text-green-600",
      bg: "bg-green-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <Card key={index} hover>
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
