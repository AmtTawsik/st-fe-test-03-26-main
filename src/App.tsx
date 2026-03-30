import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Loader2, SlidersHorizontal } from 'lucide-react';
import { useProducts } from './hooks/useProducts';
import { ProductCard } from './components/ProductCard';
import { SkeletonCard } from './components/SkeletonCard';
import { Pagination } from './components/Pagination';
import { ErrorState } from './components/ErrorState';
import { EmptyState } from './components/EmptyState';
import { RetryBanner } from './components/RetryBanner';
import { Toaster, useToast } from './components/Toast';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SidebarFilter } from './components/SidebarFilter';
import type { FilterState } from './components/SidebarFilter';

const LIMIT = 12;

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debounced;
}

function App() {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const searchDebounced = useDebounce(searchInput, 350);

  const [filters, setFilters] = useState<FilterState>({
    category: '',
    minPrice: '',
    maxPrice: '',
    inStock: false,
    sortBy: 'recommended'
  });

  const debouncedMinPrice = useDebounce(filters.minPrice, 400);
  const debouncedMaxPrice = useDebounce(filters.maxPrice, 400);

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const { toasts, addToast, dismissToast } = useToast();

  // Reset to page 1 on ANY final filter change
  useEffect(() => {
    setPage(1);
  }, [filters.category, filters.inStock, filters.sortBy, debouncedMinPrice, debouncedMaxPrice, searchDebounced]);

  const { products, loading, error, totalPages, total, isRetrying, retryCount, retry } =
    useProducts({
      page,
      limit: LIMIT,
      category: filters.category,
      search: searchDebounced,
      minPrice: debouncedMinPrice === '' ? undefined : debouncedMinPrice,
      maxPrice: debouncedMaxPrice === '' ? undefined : debouncedMaxPrice,
      inStock: filters.inStock,
      sortBy: filters.sortBy
    });
  console.log({ products });
  // Show toast on persistent error (after retries exhausted)
  const prevErrorRef = useRef<string | null>(null);
  useEffect(() => {
    if (error && error !== prevErrorRef.current) {
      addToast(error, 'error');
      prevErrorRef.current = error;
    }
    if (!error) {
      prevErrorRef.current = null;
    }
  }, [error]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleClearAllFilters = useCallback(() => {
    setFilters({
      category: '',
      minPrice: '',
      maxPrice: '',
      inStock: false,
      sortBy: 'recommended'
    });
    setSearchInput('');
    setPage(1);
  }, []);

  const skeletonCount = LIMIT;

  // Render active filter chips
  const renderFilterChips = () => {
    const chips = [];
    if (filters.category) {
      chips.push({ id: 'cat', label: filters.category, onRemove: () => setFilters(p => ({ ...p, category: '' })) });
    }
    if (filters.inStock) {
      chips.push({ id: 'stock', label: 'In Stock', onRemove: () => setFilters(p => ({ ...p, inStock: false })) });
    }
    if (filters.minPrice !== '') {
      chips.push({ id: 'min', label: `Min ৳${filters.minPrice}`, onRemove: () => setFilters(p => ({ ...p, minPrice: '' })) });
    }
    if (filters.maxPrice !== '') {
      chips.push({ id: 'max', label: `Max ৳${filters.maxPrice}`, onRemove: () => setFilters(p => ({ ...p, maxPrice: '' })) });
    }

    if (chips.length === 0) return null;

    return (
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="text-sm text-gray-500 mr-2">Active Filters:</span>
        <AnimatePresence>
          {chips.map(chip => (
            <motion.div
              key={chip.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-100"
            >
              {chip.label}
              <button onClick={chip.onRemove} className="hover:text-blue-900 transition-colors">
                <X size={14} />
              </button>
            </motion.div>
          ))}
          <button
            onClick={handleClearAllFilters}
            className="text-sm text-gray-500 hover:text-gray-900 underline ml-2 transition-colors"
          >
            Clear All
          </button>
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-slate-50 flex flex-col">
      <Navbar />

      <main className="relative flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">

        {/* Mobile Filter Button */}
        <div className="lg:hidden flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Products</h1>
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl shadow-sm text-sm font-semibold text-gray-700 active:scale-95 transition-all"
          >
            <SlidersHorizontal size={16} /> Filter & Sort
          </button>
        </div>

        {/* 2-Column Layout */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0 sticky top-28 bg-white/50 backdrop-blur-md border border-gray-100 p-6 rounded-2xl shadow-sm z-10">
            <SidebarFilter
              filters={filters}
              setFilters={setFilters}
              onClearAll={handleClearAllFilters}
            />
          </aside>

          {/* Right Product View */}
          <div className="flex-1 w-full min-w-0">

            {/* Header / Search Area */}
            <header className="mb-6 lg:mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <h1 className="hidden lg:block text-3xl font-bold text-gray-900 tracking-tight leading-tight">
                Premium Collection
              </h1>

              <div className="relative w-full sm:w-80">
                <label htmlFor="product-search" className="sr-only">Search products</label>
                <Search
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="product-search"
                  type="search"
                  value={searchInput}
                  onChange={e => setSearchInput(e.target.value)}
                  placeholder="Search products…"
                  className="w-full pl-11 pr-10 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all duration-200"
                  aria-label="Search products"
                />
                {searchInput && (
                  <button
                    onClick={() => setSearchInput('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </header>

            {/* Active Filter Chips */}
            {renderFilterChips()}

            {/* Results Counter */}
            <p className="text-gray-500 text-sm mb-6">
              {loading && !products.length
                ? 'Loading collection…'
                : total > 0
                  ? `Showing ${products.length} of ${total} products`
                  : 'No products found'}
            </p>

            <RetryBanner isRetrying={isRetrying} retryCount={retryCount} />

            {/* Product Grid State */}
            {loading && (!isRetrying || products.length === 0) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {Array.from({ length: skeletonCount }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            )}

            {isRetrying && products.length > 0 && (
              <div className="relative">
                <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-10 rounded-2xl flex items-center justify-center">
                  <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-xl shadow-lg border border-gray-100">
                    <Loader2 size={20} className="animate-spin text-blue-600" />
                    <span className="text-sm font-medium text-gray-700">Refreshing…</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 pointer-events-none select-none opacity-50">
                  {products.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </div>
              </div>
            )}

            {error && !loading && (
              <ErrorState message={error} onRetry={retry} />
            )}

            {!loading && !error && products.length === 0 && (
              <EmptyState
                search={searchDebounced}
                category={filters.category}
                onClear={handleClearAllFilters}
              />
            )}

            {!loading && !error && products.length > 0 && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${page}-${JSON.stringify(filters)}-${searchDebounced}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
                >
                  {products.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </motion.div>
              </AnimatePresence>
            )}

            {/* Pagination Layer */}
            {!error && totalPages > 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mt-12"
              >
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={newPage => {
                    setPage(newPage);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  disabled={loading}
                />
              </motion.div>
            )}

          </div>
        </div>

      </main>

      <Footer />

      <Toaster toasts={toasts} onDismiss={dismissToast} />

      {/* Mobile Off-Canvas Drawer for Filters */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 z-[60] bg-gray-900/40 backdrop-blur-sm lg:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-[70] w-full max-w-sm bg-white shadow-2xl overflow-y-auto lg:hidden flex flex-col"
            >
              <div className="sticky top-0 bg-white/90 backdrop-blur-md px-4 py-4 border-b border-gray-100 flex items-center justify-between z-10">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <SlidersHorizontal size={18} /> Filters
                </h2>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-2 -mr-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 flex-grow">
                <SidebarFilter
                  filters={filters}
                  setFilters={setFilters}
                  onClearAll={handleClearAllFilters}
                />
              </div>

              <div className="sticky bottom-0 p-4 border-t border-gray-100 bg-white">
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full py-3.5 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-md shadow-blue-600/20 active:scale-[0.98] transition-all"
                >
                  Show Results {products.length > 0 && `(${total})`}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}

export default App;
