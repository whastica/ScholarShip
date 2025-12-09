import React from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';

interface Props {
  onEdit: () => void;
}

export const ProfileCompleteness: React.FC<Props> = ({ onEdit }) => {
  const completeness = 85;

  const steps = [
    { label: 'Personal information added', status: 'complete', color: 'bg-green-500' },
    { label: 'Academic records updated', status: 'complete', color: 'bg-green-500' },
    { label: 'Add more achievements', status: 'partial', color: 'bg-yellow-500' },
    { label: 'Upload recommendation letters', status: 'pending', color: 'bg-gray-300' },
  ];

  return (
    <Card className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900">Profile Completeness</h3>
        <span className="text-2xl font-bold text-primary-600">{completeness}%</span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
        <div
          className="bg-primary-600 h-3 rounded-full"
          style={{ width: `${completeness}%` }}
        ></div>
      </div>

      <p className="text-sm text-gray-600 mb-3">
        Complete your profile to increase your chances of getting matched with scholarships!
      </p>

      <div className="space-y-2">
        {steps.map((item, i) => (
          <div key={i} className="flex items-center text-sm">
            <span className={`w-4 h-4 rounded-full ${item.color} mr-2`} />
            <span className={item.status === 'pending' ? 'text-gray-500' : 'text-gray-700'}>
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <Button className="mt-4" variant="outline" onClick={onEdit}>
        Complete Profile
      </Button>
    </Card>
  );
};
