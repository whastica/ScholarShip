import React from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, DollarSign, MapPin, Award } from "lucide-react";
import type { Scholarship } from "../../interfaces";
import { Card } from "../common/Card";
import { Button } from "../common/Button";
import { formatFullDate } from "../../utils/format";
import clsx from "clsx";

interface ScholarshipCardProps {
  scholarship: Scholarship;
}

export const ScholarshipCard: React.FC<ScholarshipCardProps> = ({ scholarship }) => {
  const navigate = useNavigate();

  const {
    id,
    title,
    description,
    amount,
    currency,
    category,
    coverageType,
    deadline,
    imageUrl,
    university,
    numberOfAwards,
  } = scholarship;

  // Mapeo de categorías a clases de Tailwind v4 compatibles
  const categoryClasses: Record<string, string> = {
    science: "bg-blue-100 text-blue-800 border border-blue-300",
    arts: "bg-purple-100 text-purple-800 border border-purple-300",
    engineering: "bg-green-100 text-green-800 border border-green-300",
    business: "bg-yellow-100 text-yellow-800 border border-yellow-300",
    medicine: "bg-red-100 text-red-800 border border-red-300",
  };

  return (
    <Card hover className="h-full flex flex-col">
      
      {/* Imagen */}
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-48 object-cover rounded-t-lg mb-4"
          loading="lazy"
        />
      )}

      {/* Contenido */}
      <div className="flex-1 flex flex-col">

        {/* Título + Categoría */}
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-900 flex-1">{title}</h3>
          <span
            className={clsx(
              "px-3 py-1 rounded-full text-xs font-semibold capitalize",
              categoryClasses[category] || "bg-gray-100 text-gray-800 border border-gray-300"
            )}
          >
            {category.replace("-", " ")}
          </span>
        </div>

        {/* Descripción */}
        <p className="text-gray-600 mb-4 line-clamp-3">{description}</p>

        {/* Info principal */}
        <div className="space-y-2 mb-4 text-sm text-gray-700">
          <div className="flex items-center">
            <DollarSign size={16} className="mr-2 text-blue-600" />
            <span className="font-semibold">
              {currency} {amount.toLocaleString()}
            </span>
            <span className="ml-2 text-gray-500">({coverageType})</span>
          </div>

          <div className="flex items-center">
            <MapPin size={16} className="mr-2 text-blue-600" />
            <span>{university?.name ?? "University"}</span>
          </div>

          <div className="flex items-center">
            <Calendar size={16} className="mr-2 text-blue-600" />
            <span>Deadline: {formatFullDate(deadline)}</span>
          </div>

          <div className="flex items-center">
            <Award size={16} className="mr-2 text-blue-600" />
            <span>{numberOfAwards} awards available</span>
          </div>
        </div>

        {/* Botón */}
        <div className="mt-auto">
          <Button fullWidth onClick={() => navigate(`/scholarships/${id}`)}>
            View Details
          </Button>
        </div>
      </div>
    </Card>
  );
};
