import type { University } from '../../interfaces';

export const UniversityHeader = ({ university }: { university: University }) => (
  <div className="mb-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-2">
      {university.name} Dashboard
    </h1>
    <p className="text-gray-600">
      Manage your scholarships and review student applications
    </p>
  </div>
);
