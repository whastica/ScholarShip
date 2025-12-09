import React from "react";
import { X } from "lucide-react";

interface Props {
  label: string;
  value: string;
  onRemove: () => void;
}

const FilterTag: React.FC<Props> = ({ label, value, onRemove }) => {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-800">
      {label}: {value}
      <button onClick={onRemove} className="ml-2 hover:text-primary-900">
        <X size={14} />
      </button>
    </span>
  );
};

export default FilterTag;