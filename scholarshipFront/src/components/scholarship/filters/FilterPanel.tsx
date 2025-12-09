import React from "react";
import { Card } from "../../common/Card";
import type { ScholarshipFilters } from "../../../interfaces";

interface Props {
  filters: ScholarshipFilters;
  handleFilterChange: (
    key: keyof ScholarshipFilters,
    value: ScholarshipFilters[keyof ScholarshipFilters] | undefined
  ) => void;
}

const FilterPanel: React.FC<Props> = ({ filters, handleFilterChange }) => {
  return (
    <Card className="mb-6 animate-fadeIn">
      <h3 className="text-lg font-semibold mb-4">Filter Options</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            value={filters.category || ""}
            onChange={(e) =>
              handleFilterChange("category", e.target.value || undefined)
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="">All Categories</option>
            <option value="merit">Merit-Based</option>
            <option value="need-based">Need-Based</option>
            <option value="sports">Sports</option>
            <option value="arts">Arts</option>
            <option value="research">Research</option>
          </select>
        </div>

        {/* Level */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Level
          </label>
          <select
            value={filters.level || ""}
            onChange={(e) =>
              handleFilterChange("level", e.target.value || undefined)
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="">All Levels</option>
            <option value="undergraduate">Undergraduate</option>
            <option value="graduate">Graduate</option>
            <option value="phd">PhD</option>
          </select>
        </div>

        {/* Coverage */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Coverage
          </label>
          <select
            value={filters.coverageType || ""}
            onChange={(e) =>
              handleFilterChange("coverageType", e.target.value || undefined)
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="">All Types</option>
            <option value="full">Full Scholarship</option>
            <option value="partial">Partial Scholarship</option>
          </select>
        </div>
      </div>
    </Card>
  );
};

export default FilterPanel;