import React, { useState, useMemo } from "react";
import { Filter } from "lucide-react";

import { useFetchScholarships } from "../hooks/useFetchScholarships";
import { ScholarshipCard } from "../components/scholarship/ScholarshipCard";

import SearchBar from "../components/scholarship/filters/SearchBar";
import FilterTag from "../components/scholarship/filters/FilterTag";
import FilterPanel from "../components/scholarship/filters/FilterPanel";

import { Button } from "../components/common/Button";
import { Card } from "../components/common/Card";

import type { ScholarshipFilters } from "../interfaces";

export const ScholarshipList: React.FC = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<ScholarshipFilters>({});
  const [searchQuery, setSearchQuery] = useState("");

  const { scholarships, loading, error } = useFetchScholarships(filters);

  /* ------------------ Filtering Logic ------------------ */
  const handleFilterChange = (
    key: keyof ScholarshipFilters,
    value: ScholarshipFilters[keyof ScholarshipFilters]
  ) => setFilters((prev) => ({ ...prev, [key]: value }));

  const runSearch = () =>
    setFilters((prev) => ({ ...prev, search: searchQuery }));

  const clearFilters = () => {
    setFilters({});
    setSearchQuery("");
  };

  /* ------------------ Client-side Filtering ------------------ */
  const filteredScholarships = useMemo(() => {
    if (!searchQuery) return scholarships;

    return scholarships.filter(
      (s) =>
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [scholarships, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Scholarship Opportunities
          </h1>
          <p className="text-lg text-gray-600 mt-2">
            Discover scholarships from universities worldwide
          </p>
        </header>

        {/* Search & Filters Bar */}
        <Card className="mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <SearchBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onSearch={runSearch}
            />

            <Button variant="outline" onClick={() => setShowFilters((prev) => !prev)}>
              <Filter size={20} className="mr-2" />
              Filters
            </Button>
          </div>

          {/* Active Filters */}
          {Object.keys(filters).length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {Object.entries(filters).map(([key, value]) =>
                value ? (
                  <FilterTag
                    key={key}
                    label={key}
                    value={String(value)}
                    onRemove={() =>
                      handleFilterChange(key as keyof ScholarshipFilters, undefined)
                    }
                  />
                ) : null
              )}

              <Button size="sm" variant="outline" onClick={clearFilters}>
                Clear All
              </Button>
            </div>
          )}
        </Card>

        {/* Filter Panel */}
        {showFilters && (
          <FilterPanel filters={filters} handleFilterChange={handleFilterChange} />
        )}

        {/* Results Section */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-gray-600">
            {filteredScholarships.length} scholarship
            {filteredScholarships.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Results */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto" />
            <p className="mt-4 text-gray-600">Loading scholarships...</p>
          </div>
        ) : error ? (
          <Card className="text-center py-12">
            <p className="text-red-600">{error}</p>
          </Card>
        ) : filteredScholarships.length === 0 ? (
          <Card className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No scholarships found matching your criteria.
            </p>
            <Button className="mt-4" onClick={clearFilters}>
              Clear Filters
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredScholarships.map((s) => (
              <ScholarshipCard key={s.id} scholarship={s} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};