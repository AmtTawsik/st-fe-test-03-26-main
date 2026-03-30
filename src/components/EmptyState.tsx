import { motion } from 'framer-motion';
import { PackageSearch } from 'lucide-react';

interface EmptyStateProps {
  search?: string;
  category?: string;
  onClear: () => void;
}

export function EmptyState({ search, category, onClear }: EmptyStateProps) {
  const hasFilter = search || category;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center py-20 px-6 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="w-20 h-20 rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
        <PackageSearch size={36} className="text-blue-400" />
      </div>
      <h2 className="text-xl font-bold text-gray-900 mb-2">No Products Found</h2>
      <p className="text-gray-500 text-sm leading-relaxed max-w-md mb-8">
        {hasFilter
          ? `No products match${search ? ` "${search}"` : ''}${category ? ` in ${category}` : ''}. Try adjusting your filters.`
          : 'There are no products available at this time.'}
      </p>
      {hasFilter && (
        <button
          onClick={onClear}
          aria-label="Clear all filters"
          className="px-6 py-2.5 border-2 border-blue-200 text-blue-600 rounded-xl font-semibold text-sm hover:bg-blue-50 transition-all duration-200 active:scale-95"
        >
          Clear Filters
        </button>
      )}
    </motion.div>
  );
}
