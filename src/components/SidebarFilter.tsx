import { SlidersHorizontal } from 'lucide-react';

export interface FilterState {
  category: string;
  minPrice: number | '';
  maxPrice: number | '';
  inStock: boolean;
  sortBy: string;
}

interface SidebarFilterProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  onClearAll: () => void;
  className?: string;
}

const CATEGORIES = ['All Categories', 'Electronics', 'Clothing', 'Home', 'Outdoors'];
const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price-low-high', label: 'Price: Low to High' },
  { value: 'price-high-low', label: 'Price: High to Low' },
];

export function SidebarFilter({ filters, setFilters, onClearAll, className = '' }: SidebarFilterProps) {
  
  const handleCategory = (cat: string) => {
    setFilters(prev => ({ ...prev, category: cat }));
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'minPrice' | 'maxPrice') => {
    const val = e.target.value;
    setFilters(prev => ({ ...prev, [field]: val === '' ? '' : Number(val) }));
  };

  const hasActiveFilters = 
    filters.category !== 'All Categories' || 
    filters.minPrice !== '' || 
    filters.maxPrice !== '' || 
    filters.inStock || 
    filters.sortBy !== 'recommended';

  return (
    <div className={`flex flex-col gap-8 ${className}`}>
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          <SlidersHorizontal size={18} /> Filters
        </h2>
        {hasActiveFilters && (
          <button 
            onClick={onClearAll}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Sort By */}
      <div>
        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Sort By</h3>
        <select 
          value={filters.sortBy}
          onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value }))}
          className="w-full bg-white border border-gray-200 text-gray-700 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer appearance-none shadow-sm"
          style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: `right 0.5rem center`, backgroundRepeat: `no-repeat`, backgroundSize: `1.5em 1.5em` }}
        >
          {SORT_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Category</h3>
        <ul className="space-y-2.5">
          {CATEGORIES.map(cat => {
            const isActive = filters.category === cat || (cat === 'All Categories' && filters.category === '');
            return (
              <li key={cat}>
                <button
                  onClick={() => handleCategory(cat === 'All Categories' ? '' : cat)}
                  className={`flex items-center gap-3 text-sm transition-colors w-full text-left ${isActive ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-blue-600' : 'bg-transparent'}`} />
                  {cat}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Price Range</h3>
        
        <style dangerouslySetInnerHTML={{__html: `
          .range-slider {
            position: relative;
            width: 100%;
            height: 6px;
            background: #E2E8F0;
            border-radius: 9999px;
            margin-top: 1.5rem;
            margin-bottom: 2rem;
          }
          .range-slider-track {
            position: absolute;
            height: 100%;
            background: #1882FF;
            border-radius: 9999px;
          }
          .range-slider input[type=range] {
            position: absolute;
            width: 100%;
            height: 6px;
            background: transparent;
            -webkit-appearance: none;
            pointer-events: none;
            margin: 0;
            top: 0;
            outline: none;
          }
          .range-slider input[type=range]::-webkit-slider-thumb {
            pointer-events: auto;
            -webkit-appearance: none;
            width: 20px;
            height: 20px;
            background: white;
            border: 2.5px solid #1882FF;
            border-radius: 50%;
            cursor: pointer;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            position: relative;
            z-index: 10;
          }
          .range-slider input[type=range]::-moz-range-thumb {
            pointer-events: auto;
            width: 20px;
            height: 20px;
            background: white;
            border: 2.5px solid #1882FF;
            border-radius: 50%;
            cursor: pointer;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            position: relative;
            z-index: 10;
          }
        `}} />

        <div className="flex justify-between items-center text-sm font-semibold text-[#1A2B3D] mb-2">
          <span>৳ {filters.minPrice || 0}</span>
          <span>৳ {filters.maxPrice || 5000}</span>
        </div>

        <div className="range-slider">
          <div 
            className="range-slider-track"
            style={{
              left: `${((Number(filters.minPrice) || 0) / 5000) * 100}%`,
              right: `${100 - ((Number(filters.maxPrice) || 5000) / 5000) * 100}%`
            }}
          />
          <input 
            type="range" 
            min="0" 
            max="5000" 
            step="50"
            value={filters.minPrice || 0}
            onChange={(e) => {
              const val = Number(e.target.value);
              const max = Number(filters.maxPrice) || 5000;
              if (val <= max) {
                setFilters(p => ({ ...p, minPrice: val === 0 ? '' : val }));
              }
            }}
            style={{ zIndex: (Number(filters.minPrice) || 0) > 4000 ? 5 : 3 }}
          />
          <input 
            type="range" 
            min="0" 
            max="5000" 
            step="50"
            value={filters.maxPrice || 5000}
            onChange={(e) => {
              const val = Number(e.target.value);
              const min = Number(filters.minPrice) || 0;
              if (val >= min) {
                setFilters(p => ({ ...p, maxPrice: val === 5000 ? '' : val }));
              }
            }}
            style={{ zIndex: 4 }}
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5A6573] text-sm">৳</span>
            <input 
              type="number" 
              placeholder="0"
              min="0"
              value={filters.minPrice}
              onChange={(e) => handlePriceChange(e, 'minPrice')}
              className="w-full bg-[#f8fafc] border border-gray-200 text-[#1A2B3D] font-medium text-sm rounded-xl py-2.5 pl-7 pr-3 focus:outline-none focus:ring-2 focus:ring-[#1882FF]/40 focus:border-[#1882FF] transition-all shadow-sm"
            />
          </div>
          <span className="text-gray-300">-</span>
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5A6573] text-sm">৳</span>
            <input 
              type="number" 
              placeholder="5000"
              min="0"
              value={filters.maxPrice}
              onChange={(e) => handlePriceChange(e, 'maxPrice')}
              className="w-full bg-[#f8fafc] border border-gray-200 text-[#1A2B3D] font-medium text-sm rounded-xl py-2.5 pl-7 pr-3 focus:outline-none focus:ring-2 focus:ring-[#1882FF]/40 focus:border-[#1882FF] transition-all shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Availability */}
      <div>
        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Availability</h3>
        <label className="flex items-center gap-3 cursor-pointer group">
          <div className="relative flex items-center justify-center">
            <input 
              type="checkbox" 
              checked={filters.inStock}
              onChange={(e) => setFilters(prev => ({ ...prev, inStock: e.target.checked }))}
              className="peer sr-only"
            />
            <div className="w-5 h-5 border-2 border-gray-300 rounded peer-checked:bg-blue-600 peer-checked:border-blue-600 peer-focus:ring-2 peer-focus:ring-blue-500/30 transition-all bg-white" />
            <svg className="absolute w-3.5 h-3.5 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">In Stock Only</span>
        </label>
      </div>

    </div>
  );
}
