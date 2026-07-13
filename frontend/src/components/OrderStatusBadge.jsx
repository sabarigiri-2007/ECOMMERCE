import Badge from './Badge';

const statusConfig = {
  pending: { label: 'Pending', variant: 'warning' },
  confirmed: { label: 'Confirmed', variant: 'primary' },
  processing: { label: 'Processing', variant: 'info' },
  shipped: { label: 'Shipped', variant: 'orange' },
  delivered: { label: 'Delivered', variant: 'success' },
  cancelled: { label: 'Cancelled', variant: 'danger' },
  returned: { label: 'Returned', variant: 'purple' },
};

import PropTypes from 'prop-types';

function OrderStatusBadge({ status }) {
  const config = statusConfig[status] || { label: status, variant: 'default' };
  return (
    <Badge variant={config.variant} className="text-xs uppercase tracking-wide font-bold px-3 py-1">
      {config.label}
    </Badge>
  );
}

OrderStatusBadge.propTypes = {
  status: PropTypes.oneOf([
    'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'returned',
  ]).isRequired,
};

export default OrderStatusBadge;
