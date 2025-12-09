import { Award, FileText, Users } from 'lucide-react';
import { Card } from '../common/Card';

export const UniversityQuickActions = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
    <Card hover className="cursor-pointer">
      <div className="text-center py-6">
        <div className="bg-primary-100 text-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Award size={32} />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Manage Scholarships</h3>
        <p className="text-sm text-gray-600">Create and edit scholarship opportunities</p>
      </div>
    </Card>

    <Card hover className="cursor-pointer">
      <div className="text-center py-6">
        <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <FileText size={32} />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Review Applications</h3>
        <p className="text-sm text-gray-600">Process student applications</p>
      </div>
    </Card>

    <Card hover className="cursor-pointer">
      <div className="text-center py-6">
        <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Users size={32} />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Student Database</h3>
        <p className="text-sm text-gray-600">Browse qualified candidates</p>
      </div>
    </Card>
  </div>
);
