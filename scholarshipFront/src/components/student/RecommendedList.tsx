import React from 'react';
import { Button } from '../common/Button';
import { ScholarshipCard } from '../scholarship/ScholarshipCard';
import type { Scholarship } from '../../interfaces';

interface Props {
  loading: boolean;
  scholarships: Scholarship[];
  onViewAll: () => void;
}

export const RecommendedList: React.FC<Props> = ({
  loading,
  scholarships,
  onViewAll,
}) => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Recommended for You</h2>
          <p className="text-gray-600">Scholarships matching your profile</p>
        </div>

        <Button variant="outline" onClick={onViewAll}>
          View All
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto" />
          <p className="mt-4 text-gray-600">Loading recommendations...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scholarships.map((sch) => (
            <ScholarshipCard key={sch.id} scholarship={sch} />
          ))}
        </div>
      )}
    </div>
  );
};
