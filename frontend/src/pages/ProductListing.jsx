import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import FilterSidebar from '../components/FilterSidebar';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';
import { PackageX } from 'lucide-react';
import { getProducts, getBrands } from '../api/productService';
import { useFetch } from '../hooks/useFetch';

function ProductListing() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Parse filters from URL
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    brand: searchParams.get('brand') || '',
    minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined,
    maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
    rating: searchParams.get('rating') ? Number(searchParams.get('rating')) : undefined,
    sort: searchParams.get('sort') || '',
    page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
  });

  const { data: brands = [] } = useFetch(getBrands, []);

  // Fetch products based on filters
  const [productsData, setProductsData] = useState({ products: [], total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getProducts(filters)
      .then((res) => {
        if (active) setProductsData(res);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [filters]);

  // Sync URL with filters
  useEffect(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== '' && value !== undefined && value !== null && (key !== 'page' || value > 1)) {
        params.set(key, value);
      }
    });
    setSearchParams(params, { replace: true });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const handleSortChange = (e) => {
    setFilters({ ...filters, sort: e.target.value, page: 1 });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6" aria-labelledby="listing-heading">
      <h1 id="listing-heading" className="sr-only">Products</h1>

      {/* Breadcrumb / Search term */}
      {filters.search && (
        <p className="text-sm text-gray-500 mb-4">
          Showing results for <span className="font-bold text-gray-900">"{filters.search}"</span>
        </p>
      )}

      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Sidebar */}
        <div className="w-full md:w-64 shrink-0">
          <FilterSidebar filters={filters} onChange={setFilters} brands={brands} />
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between mb-4">
            <span className="text-sm font-semibold text-gray-700">
              {loading ? 'Loading...' : `${productsData?.total || 0} Products`}
            </span>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-sm text-gray-600 font-medium">Sort By</label>
              <select
                id="sort"
                value={filters.sort}
                onChange={handleSortChange}
                className="text-sm border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500 py-1 pl-2 pr-6 bg-gray-50"
              >
                <option value="">Relevance</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="discount">Highest Discount</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : productsData?.products?.length > 0 ? (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                {(productsData.products || []).map(p => <ProductCard key={p?.id || Math.random()} product={p} />)}
              </div>
              
              {/* Pagination */}
              {(productsData?.totalPages || 0) > 1 && (
                <div className="mt-8 flex justify-center gap-2">
                  <button
                    disabled={filters.page === 1}
                    onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
                    className="px-4 py-2 border rounded hover:bg-gray-50 disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <span className="px-4 py-2 text-sm font-medium">
                    Page {filters.page} of {productsData?.totalPages || 1}
                  </span>
                  <button
                    disabled={filters.page === (productsData?.totalPages || 1)}
                    onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
                    className="px-4 py-2 border rounded hover:bg-gray-50 disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <EmptyState
              icon={PackageX}
              title="No products found"
              description="Try adjusting your filters or search query."
              action={() => setFilters({ page: 1 })}
              actionLabel="Clear Filters"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductListing;
