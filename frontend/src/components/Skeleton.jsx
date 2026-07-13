import PropTypes from 'prop-types';
import { cn } from '../utils/cn';

function Skeleton({ className = '', width, height, rounded = false, circle = false }) {
  return (
    <div
      className={cn(
        'skeleton',
        circle ? 'rounded-full' : rounded ? 'rounded-lg' : 'rounded',
        className
      )}
      style={{ width, height }}
      aria-hidden="true"
      role="presentation"
    />
  );
}

Skeleton.propTypes = {
  className: PropTypes.string,
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  rounded: PropTypes.bool,
  circle: PropTypes.bool,
};

export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm">
      <Skeleton className="w-full" height={220} />
      <div className="p-3 space-y-2">
        <Skeleton className="w-3/4" height={16} />
        <Skeleton className="w-1/2" height={14} />
        <Skeleton className="w-1/3" height={20} />
        <Skeleton className="w-2/3" height={12} />
      </div>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Skeleton className="w-full rounded-xl" height={450} />
        <div className="space-y-4">
          <Skeleton className="w-3/4" height={28} />
          <Skeleton className="w-1/2" height={20} />
          <Skeleton className="w-1/3" height={36} />
          <Skeleton className="w-full" height={80} />
          <Skeleton className="w-full" height={50} />
          <Skeleton className="w-full" height={50} />
        </div>
      </div>
    </div>
  );
}

export function OrderCardSkeleton() {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm space-y-3">
      <div className="flex justify-between">
        <Skeleton width={160} height={18} />
        <Skeleton width={80} height={24} rounded />
      </div>
      <div className="flex gap-3">
        <Skeleton width={70} height={70} rounded />
        <div className="flex-1 space-y-2">
          <Skeleton className="w-3/4" height={16} />
          <Skeleton className="w-1/3" height={14} />
          <Skeleton className="w-1/4" height={20} />
        </div>
      </div>
    </div>
  );
}

export default Skeleton;
