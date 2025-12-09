import type { University } from '../../interfaces';
import { Card } from '../common/Card';

export const UniversityInfoCard = ({ university }: { university: University }) => (
  <Card className="mb-8">
    <div className="flex items-start space-x-4">
      {university.logo && (
        <img src={university.logo} alt={university.name} className="w-20 h-20 rounded-lg" />
      )}
      <div className="flex-1">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{university.name}</h2>
        <p className="text-gray-600 mb-2">{university.description}</p>

        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <span>{university.city}, {university.country}</span>
          {university.ranking && <span>Ranking: #{university.ranking}</span>}
        </div>
      </div>
    </div>
  </Card>
);
