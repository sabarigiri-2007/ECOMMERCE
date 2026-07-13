import PropTypes from 'prop-types';
import { Star } from 'lucide-react';

function RatingStars({ rating, reviewCount, size = 'sm', showCount = true }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  const starSize = size === 'sm' ? 12 : size === 'md' ? 16 : 20;

  return (
    <div className="flex items-center gap-1.5" aria-label={`Rated ${rating} out of 5 stars`}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star
            key={`full-${i}`}
            size={starSize}
            className="text-yellow-400 fill-yellow-400"
            aria-hidden="true"
          />
        ))}
        {hasHalf && (
          <div className="relative" aria-hidden="true">
            <Star size={starSize} className="text-gray-300 fill-gray-300" />
            <div className="absolute inset-0 overflow-hidden w-1/2">
              <Star size={starSize} className="text-yellow-400 fill-yellow-400" />
            </div>
          </div>
        )}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <Star
            key={`empty-${i}`}
            size={starSize}
            className="text-gray-300 fill-gray-300"
            aria-hidden="true"
          />
        ))}
      </div>
      <span className={`font-semibold text-gray-800 ${size === 'sm' ? 'text-xs' : 'text-sm'}`}>
        {rating.toFixed(1)}
      </span>
      {showCount && reviewCount !== undefined && (
        <span className={`text-gray-500 ${size === 'sm' ? 'text-xs' : 'text-sm'}`}>
          ({reviewCount.toLocaleString('en-IN')})
        </span>
      )}
    </div>
  );
}

RatingStars.propTypes = {
  rating: PropTypes.number.isRequired,
  reviewCount: PropTypes.number,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  showCount: PropTypes.bool,
};

export default RatingStars;
