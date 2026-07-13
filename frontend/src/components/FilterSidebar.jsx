import PropTypes from 'prop-types';
import { useState, useCallback } from 'react';
import { ChevronDown, ChevronUp, Star, RotateCcw } from 'lucide-react';
import mockCategories from '../data/mockCategories';

const PRICE_RANGES = [
  { label: 'Under ₹500', min: 0, max: 500 },
  { label: '₹500 – ₹2,000', min: 500, max: 2000 },
  { label: '₹2,000 – ₹10,000', min: 2000, max: 10000 },
  { label: '₹10,000 – ₹50,000', min: 10000, max: 50000 },
  { label: 'Above ₹50,000', min: 50000, max: Infinity },
];

const RATINGS = [4, 3, 2];

function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100 pb-4 mb-4">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between w-full text-left font-semibold text-gray-800 mb-3 hover:text-blue-600"
        aria-expanded={open}
      >
        {title}
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {open && <div>{children}</div>}
    </div>
  );
}

FilterSection.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  defaultOpen: PropTypes.bool,
};

function FilterSidebar({ filters, onChange, brands = [] }) {
  const handleCategory = (catId) => {
    onChange({ ...filters, category: filters.category === catId ? '' : catId, page: 1 });
  };

  const handlePriceRange = (range) => {
    const key = `${range.min}-${range.max}`;
    const current = `${filters.minPrice}-${filters.maxPrice}`;
    if (current === key) {
      onChange({ ...filters, minPrice: undefined, maxPrice: undefined, page: 1 });
    } else {
      onChange({ ...filters, minPrice: range.min, maxPrice: range.max === Infinity ? undefined : range.max, page: 1 });
    }
  };

  const handleRating = (r) => {
    onChange({ ...filters, rating: filters.rating === r ? undefined : r, page: 1 });
  };

  const handleBrand = (brand) => {
    onChange({ ...filters, brand: filters.brand === brand ? '' : brand, page: 1 });
  };

  const handleReset = useCallback(() => {
    onChange({ page: 1 });
  }, [onChange]);

  const activeCount = [
    filters.category,
    filters.minPrice,
    filters.rating,
    filters.brand,
  ].filter(Boolean).length;

  return (
    <aside className="bg-white rounded-xl shadow-sm p-4 sticky top-20" aria-label="Product filters">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-gray-900">
          Filters {activeCount > 0 && <span className="text-blue-600">({activeCount})</span>}
        </h2>
        {activeCount > 0 && (
          <button
            onClick={handleReset}
            className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1 font-semibold"
            aria-label="Reset all filters"
          >
            <RotateCcw size={12} /> Reset
          </button>
        )}
      </div>

      {/* Categories */}
      <FilterSection title="Category">
        <ul className="space-y-1.5">
          {mockCategories.map((cat) => (
            <li key={cat.id}>
              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 hover:text-blue-600">
                <input
                  type="radio"
                  name="category"
                  checked={filters.category === cat.id}
                  onChange={() => handleCategory(cat.id)}
                  className="accent-blue-600"
                />
                {cat.name}
              </label>
            </li>
          ))}
        </ul>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range">
        <ul className="space-y-1.5">
          {PRICE_RANGES.map((range) => {
            const key = `${range.min}-${range.max}`;
            const current = `${filters.minPrice ?? ''}-${filters.maxPrice ?? ''}`;
            const isActive =
              filters.minPrice === range.min &&
              (range.max === Infinity ? !filters.maxPrice : filters.maxPrice === range.max);
            return (
              <li key={key}>
                <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 hover:text-blue-600">
                  <input
                    type="radio"
                    name="price"
                    checked={isActive}
                    onChange={() => handlePriceRange(range)}
                    className="accent-blue-600"
                  />
                  {range.label}
                </label>
              </li>
            );
          })}
        </ul>
      </FilterSection>

      {/* Customer Rating */}
      <FilterSection title="Customer Rating">
        <ul className="space-y-1.5">
          {RATINGS.map((r) => (
            <li key={r}>
              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 hover:text-blue-600">
                <input
                  type="radio"
                  name="rating"
                  checked={filters.rating === r}
                  onChange={() => handleRating(r)}
                  className="accent-blue-600"
                />
                <span className="flex items-center gap-1">
                  {r}+ <Star size={12} className="text-yellow-400 fill-yellow-400" aria-hidden="true" />
                </span>
              </label>
            </li>
          ))}
        </ul>
      </FilterSection>

      {/* Brands */}
      {(brands?.length || 0) > 0 && (
        <FilterSection title="Brand">
          <ul className="space-y-1.5 max-h-48 overflow-y-auto scrollbar-hide">
            {(brands || []).map((brand) => (
              <li key={brand}>
                <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 hover:text-blue-600">
                  <input
                    type="checkbox"
                    checked={filters.brand === brand}
                    onChange={() => handleBrand(brand)}
                    className="accent-blue-600"
                  />
                  {brand}
                </label>
              </li>
            ))}
          </ul>
        </FilterSection>
      )}
    </aside>
  );
}

FilterSidebar.propTypes = {
  filters: PropTypes.object.isRequired,
  onChange: PropTypes.func.isRequired,
  brands: PropTypes.arrayOf(PropTypes.string),
};

export default FilterSidebar;
