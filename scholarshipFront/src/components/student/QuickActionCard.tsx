import React from 'react';
import { Card } from '../common/Card';

interface Props {
  title: string;
  icon: React.ReactNode;
  description: string;
  color: 'primary' | 'blue' | 'green';
  onClick?: () => void;
}

export const QuickActionCard: React.FC<Props> = ({
  title,
  icon,
  description,
  color,
  onClick,
}) => {
  const colorMap: Record<string, string> = {
    primary: 'bg-primary-100 text-primary-600',
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
  };

  return (
    <Card hover className="cursor-pointer" onClick={onClick}>
      <div className="text-center py-6">
        <div
          className={`${colorMap[color]} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}
        >
          {icon}
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </Card>
  );
};
