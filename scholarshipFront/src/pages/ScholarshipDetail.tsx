import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import InfoRow from "../components/common/InfoRow";

interface ScholarshipDetailData {
  id: string;
  title: string;
  description: string;
  country: string;
  university: string;
  level: string;
  modality: string;
  benefits: string[];
  requirements: string[];
  deadline: string;
  category: string;
}

const ScholarshipDetail: React.FC = () => {
  const { id } = useParams();
  const [scholarship, setScholarship] = useState<ScholarshipDetailData | null>(
    null
  );

  useEffect(() => {
    const loadScholarship = async () => {
      // Simula delay como si fuera fetch real
      await Promise.resolve();

      setScholarship({
        id: id || "1",
        title: "Beca Internacional STEM 2025",
        description:
          "Programa de beca completo para estudiantes sobresalientes en áreas STEM. Cubre matrícula, materiales y alojamiento.",
        country: "Estados Unidos",
        university: "MIT - Massachusetts Institute of Technology",
        level: "Pregrado / Posgrado",
        modality: "Presencial",
        benefits: ["Matrícula completa", "Alojamiento", "Materiales", "Seguro médico"],
        requirements: [
          "Promedio mínimo 4.5 / 5.0",
          "Dominio del inglés",
          "Carta de motivación",
          "2 cartas de recomendación",
        ],
        deadline: "30 de Abril de 2025",
        category: "STEM",
      });
    };

    loadScholarship();
  }, [id]);

  if (!scholarship)
    return (
      <div className="text-center mt-10 text-gray-700 dark:text-gray-200">
        Cargando...
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-0 py-10">
      {/* Título */}
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        {scholarship.title}
      </h1>

      {/* Descripción */}
      <p className="text-gray-700 dark:text-gray-300 text-lg mb-6 leading-relaxed">
        {scholarship.description}
      </p>

      {/* Información principal */}
      <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Información general
        </h2>

        <InfoRow label="País" value={scholarship.country} />
        <InfoRow label="Universidad" value={scholarship.university} />
        <InfoRow label="Nivel académico" value={scholarship.level} />
        <InfoRow label="Modalidad" value={scholarship.modality} />
        <InfoRow label="Fecha límite" value={scholarship.deadline} />
        <InfoRow label="Categoría" value={scholarship.category} />
      </div>

      {/* Beneficios */}
      <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Beneficios
        </h2>

        <ul className="list-disc ml-6 space-y-2 text-gray-800 dark:text-gray-300">
          {scholarship.benefits.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>

      {/* Requisitos */}
      <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Requisitos
        </h2>

        <ul className="list-disc ml-6 space-y-2 text-gray-800 dark:text-gray-300">
          {scholarship.requirements.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div className="text-center mt-10">
        <button className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium shadow-md transition">
          Aplicar ahora
        </button>
      </div>
    </div>
  );
};

export default ScholarshipDetail;