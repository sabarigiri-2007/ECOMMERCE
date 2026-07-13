import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PLACEHOLDER = '/images/placeholder.png';

const banners = [
  {
    id: 'b1',
    title: 'Mega Electronics Sale',
    subtitle: 'Up to 40% off on smartphones, laptops & more',
    cta: 'Shop Now',
    ctaLink: '/products?category=cat-1',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=400&fit=crop&auto=format',
    gradient: 'from-blue-900/70 to-blue-600/30',
  },
  {
    id: 'b2',
    title: 'Fashion Forward',
    subtitle: 'New arrivals from top brands — flat 50% off',
    cta: 'Explore Now',
    ctaLink: '/products?category=cat-2',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=400&fit=crop&auto=format',
    gradient: 'from-purple-900/70 to-pink-600/30',
  },
  {
    id: 'b3',
    title: 'Home Makeover Sale',
    subtitle: 'Furniture & appliances at unbeatable prices',
    cta: 'Shop Home',
    ctaLink: '/products?category=cat-3',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&h=400&fit=crop&auto=format',
    gradient: 'from-green-900/70 to-teal-600/30',
  },
  {
    id: 'b4',
    title: 'Big Saving Days',
    subtitle: 'Deals across every category — up to 70% off!',
    cta: 'See All Deals',
    ctaLink: '/products',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&h=400&fit=crop&auto=format',
    gradient: 'from-yellow-900/70 to-orange-600/30',
  },
];

function BannerCarousel() {
  const [current, setCurrent] = useState(0);
  const [imgErrors, setImgErrors] = useState({});
  const intervalRef = useRef(null);
  const total = banners.length;

  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total]);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + total) % total), [total]);

  // Auto-play
  useEffect(() => {
    intervalRef.current = setInterval(next, 5000);
    return () => clearInterval(intervalRef.current);
  }, [next]);

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(next, 5000);
  };

  const goTo = (idx) => {
    setCurrent(idx);
    resetTimer();
  };
  const handlePrev = () => { prev(); resetTimer(); };
  const handleNext = () => { next(); resetTimer(); };

  return (
    <section
      className="relative w-full overflow-hidden rounded-none md:rounded-xl shadow-md"
      aria-label="Promotional banner carousel"
      aria-roledescription="carousel"
    >
      {/* Track */}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
        aria-live="polite"
      >
        {banners.map((banner, idx) => (
          <div
            key={banner.id}
            className="relative w-full shrink-0 h-[200px] md:h-[360px]"
            aria-label={`${idx + 1} of ${total}: ${banner.title}`}
            aria-hidden={idx !== current}
          >
            <img
              src={imgErrors[banner.id] ? PLACEHOLDER : banner.image}
              alt={banner.title}
              width={1200}
              height={400}
              loading="lazy"
              onError={() => setImgErrors((prev) => ({ ...prev, [banner.id]: true }))}
              className="w-full h-full object-cover"
            />
            {/* Gradient overlay */}
            <div className={`absolute inset-0 bg-gradient-to-r ${banner.gradient}`} />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16">
              <h2 className="text-2xl md:text-4xl font-extrabold text-white drop-shadow-lg mb-2">
                {banner.title}
              </h2>
              <p className="text-sm md:text-lg text-white/90 mb-4 max-w-md">{banner.subtitle}</p>
              <a
                href={banner.ctaLink}
                className="inline-block self-start bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-6 py-2.5 rounded-lg text-sm md:text-base transition-colors shadow-lg"
              >
                {banner.cta}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white rounded-full shadow flex items-center justify-center transition-colors z-10"
        aria-label="Previous banner"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white rounded-full shadow flex items-center justify-center transition-colors z-10"
        aria-label="Next banner"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {banners.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goTo(idx)}
            className={`rounded-full transition-all ${
              idx === current ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
            aria-current={idx === current ? 'true' : undefined}
          />
        ))}
      </div>
    </section>
  );
}

export default BannerCarousel;
