// API Configuration (for future use)
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

// App Configuration
export const APP_NAME = 'Scholarship Marketplace';
export const APP_VERSION = '1.0.0';

// Pagination
export const ITEMS_PER_PAGE = 12;

// Date Formats
export const DATE_FORMAT = 'YYYY-MM-DD';
export const DATETIME_FORMAT = 'YYYY-MM-DD HH:mm:ss';

// Scholarship Categories
export const SCHOLARSHIP_CATEGORIES = [
  { value: 'merit', label: 'Merit-Based' },
  { value: 'need-based', label: 'Need-Based' },
  { value: 'sports', label: 'Sports' },
  { value: 'arts', label: 'Arts' },
  { value: 'research', label: 'Research' },
];

// Academic Levels
export const ACADEMIC_LEVELS = [
  { value: 'undergraduate', label: 'Undergraduate' },
  { value: 'graduate', label: 'Graduate' },
  { value: 'phd', label: 'PhD' },
];

// Coverage Types
export const COVERAGE_TYPES = [
  { value: 'full', label: 'Full Scholarship' },
  { value: 'partial', label: 'Partial Scholarship' },
];

// Achievement Categories
export const ACHIEVEMENT_CATEGORIES = [
  { value: 'academic', label: 'Academic' },
  { value: 'sports', label: 'Sports' },
  { value: 'arts', label: 'Arts' },
  { value: 'leadership', label: 'Leadership' },
  { value: 'community', label: 'Community Service' },
];