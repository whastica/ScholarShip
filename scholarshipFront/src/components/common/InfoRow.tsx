import React from "react";

interface InfoRowProps {
  label: string;
  value: string | number | React.ReactNode;
}

const InfoRow: React.FC<InfoRowProps> = ({ label, value }) => {
  return (
    <div className="flex justify-between border-b border-gray-200 dark:border-gray-700 py-2">
      <span className="font-medium text-gray-700 dark:text-gray-300">
        {label}
      </span>

      <span className="text-gray-900 dark:text-gray-200 text-right">
        {value}
      </span>
    </div>
  );
};

export default InfoRow;