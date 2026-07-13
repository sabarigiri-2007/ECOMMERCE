import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import BannerCarousel from '../components/BannerCarousel';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/Skeleton';
import { useFetch } from '../hooks/useFetch';
import { getCategories } from '../api/productService';
import { getFeaturedProducts } from '../api/productService';
import mockProducts from '../data/mockProducts';

function SectionHeader({ title, subtitle, link, linkLabel = 'View All' }) {
  return (
    <div className="flex items-end justify-between mb-4">
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-gray-900">{title}</h2>
        {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
      {link && (
        <Link
          to={link}
          className="text-blue-600 text-sm font-semibold hover:underline flex items-center gap-1"
        >
          {linkLabel} <ChevronRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

function Home() {
  useEffect(() => {
    document.title = 'Shopkart — Best Deals Online in India';
  }, []);

  const { data: categories, loading: catLoading } = useFetch(getCategories, []);
  const { data: featured, loading: featLoading } = useFetch(getFeaturedProducts, []);

  const deals = mockProducts.filter((p) => p.discount >= 30).slice(0, 4);
  const newArrivals = [...mockProducts].reverse().slice(0, 8);

  return (
    <div className="max-w-7xl mx-auto px-3 md:px-6 py-4 space-y-10">
      {/* Hero Banner */}
      <BannerCarousel />

      {/* Shop by Category */}
      <section aria-labelledby="categories-heading">
        <SectionHeader
          title="Shop by Category"
          subtitle="Explore our wide range of product categories"
          link="/products"
          linkLabel="All Categories"
        />
        <div
          className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-3"
          id="categories-heading"
        >
          {catLoading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="skeleton w-16 h-16 md:w-20 md:h-20 rounded-full" />
                  <div className="skeleton w-14 h-3 rounded" />
                </div>
              ))
            : (categories || []).map((cat) => <CategoryCard key={cat.id} category={cat} />)}
        </div>
      </section>

      {/* Today's Deals */}
      <section aria-labelledby="deals-heading">
        <SectionHeader
          title="🔥 Today's Hottest Deals"
          subtitle="Limited time offers — grab them before they're gone!"
          link="/products?sort=discount"
          linkLabel="All Deals"
        />
        <div
          id="deals-heading"
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
        >
          {deals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section aria-labelledby="featured-heading">
        <SectionHeader
          title="⭐ Featured Products"
          subtitle="Hand-picked by our editors"
          link="/products?sort=rating"
          linkLabel="View More"
        />
        <div
          id="featured-heading"
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
        >
          {featLoading
            ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : (featured || []).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* New Arrivals */}
      <section aria-labelledby="new-heading">
        <SectionHeader
          title="🆕 New Arrivals"
          subtitle="Fresh products just added to our store"
          link="/products"
          linkLabel="Shop All"
        />
        <div
          id="new-heading"
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
        >
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section
        className="rounded-xl overflow-hidden relative h-40 md:h-56 bg-gradient-to-r from-blue-700 to-blue-500 flex items-center px-8 md:px-16"
        aria-label="Promotional offer"
      >
        <div className="text-white">
          <h2 className="text-2xl md:text-4xl font-extrabold mb-1">Download the App!</h2>
          <p className="text-sm md:text-base text-blue-100 mb-4">
            Get exclusive app-only deals. Save extra 10% on every purchase.
          </p>
          <div className="flex gap-3">
            <span className="bg-yellow-400 text-gray-900 font-bold px-5 py-2 rounded-lg text-sm cursor-pointer hover:bg-yellow-300 transition-colors">
              App Store
            </span>
            <span className="bg-white/20 text-white font-bold px-5 py-2 rounded-lg text-sm cursor-pointer hover:bg-white/30 transition-colors border border-white/30">
              Google Play
            </span>
          </div>
        </div>
        <div className="absolute right-8 top-0 bottom-0 flex items-center opacity-10 text-white text-9xl font-black pointer-events-none select-none">
          SK
        </div>
      </section>
    </div>
  );
}

export default Home;
