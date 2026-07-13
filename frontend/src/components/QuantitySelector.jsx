import PropTypes from 'prop-types';
import { Minus, Plus } from 'lucide-react';

function QuantitySelector({ quantity, min = 1, max = 10, onChange, size = 'md' }) {
  const handleDecrement = () => {
    if (quantity > min) onChange(quantity - 1);
  };
  const handleIncrement = () => {
    if (quantity < max) onChange(quantity + 1);
  };

  const sizeMap = {
    sm: { btn: 'w-6 h-6', icon: 12, text: 'text-sm w-8' },
    md: { btn: 'w-8 h-8', icon: 16, text: 'text-base w-10' },
    lg: { btn: 'w-10 h-10', icon: 18, text: 'text-lg w-12' },
  };
  const s = sizeMap[size] || sizeMap.md;

  return (
    <div
      className="inline-flex items-center border border-gray-300 rounded-md overflow-hidden"
      role="group"
      aria-label="Quantity selector"
    >
      <button
        onClick={handleDecrement}
        disabled={quantity <= min}
        className={`${s.btn} flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer`}
        aria-label="Decrease quantity"
      >
        <Minus size={s.icon} />
      </button>
      <span
        className={`${s.text} text-center font-semibold text-gray-800 border-x border-gray-300 select-none`}
        aria-live="polite"
        aria-label={`Quantity: ${quantity}`}
      >
        {quantity}
      </span>
      <button
        onClick={handleIncrement}
        disabled={quantity >= max}
        className={`${s.btn} flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer`}
        aria-label="Increase quantity"
      >
        <Plus size={s.icon} />
      </button>
    </div>
  );
}

QuantitySelector.propTypes = {
  quantity: PropTypes.number.isRequired,
  min: PropTypes.number,
  max: PropTypes.number,
  onChange: PropTypes.func.isRequired,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
};

export default QuantitySelector;
