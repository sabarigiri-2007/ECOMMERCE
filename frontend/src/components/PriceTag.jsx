import PropTypes from 'prop-types';
import { formatPrice } from '../utils/formatPrice';

function PriceTag({ price, originalPrice, discount, size = 'md' }) {
  const sizeMap = {
    sm: { price: 'text-base', original: 'text-xs', badge: 'text-xs px-1.5 py-0.5' },
    md: { price: 'text-xl', original: 'text-sm', badge: 'text-xs px-2 py-0.5' },
    lg: { price: 'text-3xl', original: 'text-base', badge: 'text-sm px-2 py-0.5' },
  };
  const s = sizeMap[size] || sizeMap.md;

  return (
    <div className="flex items-center flex-wrap gap-2">
      <span className={`font-bold text-gray-900 ${s.price}`} aria-label={`Price: ${formatPrice(price)}`}>
        {formatPrice(price)}
      </span>
      {originalPrice && originalPrice > price && (
        <span
          className={`line-through text-gray-400 ${s.original}`}
          aria-label={`Original price: ${formatPrice(originalPrice)}`}
        >
          {formatPrice(originalPrice)}
        </span>
      )}
      {discount > 0 && (
        <span
          className={`bg-green-100 text-green-700 font-semibold rounded ${s.badge}`}
          aria-label={`${discount}% off`}
        >
          {discount}% off
        </span>
      )}
    </div>
  );
}

PriceTag.propTypes = {
  price: PropTypes.number.isRequired,
  originalPrice: PropTypes.number,
  discount: PropTypes.number,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
};

export default PriceTag;
