export const CATEGORY_COLORS: Record<string, string> = {
  merit: 'bg-blue-100 text-blue-800',
  'need-based': 'bg-green-100 text-green-800',
  sports: 'bg-orange-100 text-orange-800',
  arts: 'bg-purple-100 text-purple-800',
  research: 'bg-pink-100 text-pink-800',
  default: 'bg-gray-100 text-gray-800',
};

export const getCategoryColor = (category: string): string => {
  return CATEGORY_COLORS[category] || CATEGORY_COLORS.default;
};