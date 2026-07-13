import PropTypes from 'prop-types';
import { cn } from '../utils/cn';

const variantMap = {
  default: 'bg-gray-100 text-gray-700',
  primary: 'bg-blue-100 text-blue-700',
  success: 'bg-green-100 text-green-700',
  warning: 'bg-yellow-100 text-yellow-800',
  danger: 'bg-red-100 text-red-700',
  info: 'bg-cyan-100 text-cyan-700',
  orange: 'bg-orange-100 text-orange-700',
  purple: 'bg-purple-100 text-purple-700',
};

function Badge({ children, variant = 'default', className = '', ...rest }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold',
        variantMap[variant] || variantMap.default,
        className
      )}
      {...rest}
    >
      {children}
    </span>
  );
}

Badge.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf([
    'default', 'primary', 'success', 'warning', 'danger', 'info', 'orange', 'purple',
  ]),
  className: PropTypes.string,
};

export default Badge;
