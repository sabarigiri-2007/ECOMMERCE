import PropTypes from 'prop-types';
import { PackageOpen } from 'lucide-react';
import Button from './Button';

function EmptyState({
  title = 'Nothing here yet',
  description = '',
  icon: Icon = PackageOpen,
  action,
  actionLabel = 'Go back',
}) {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 px-6 text-center"
      role="status"
      aria-label={title}
    >
      <div className="w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center mb-6">
        <Icon size={48} className="text-blue-400" aria-hidden="true" />
      </div>
      <h2 className="text-xl font-bold text-gray-800 mb-2">{title}</h2>
      {description && <p className="text-gray-500 max-w-sm mb-6">{description}</p>}
      {action && (
        <Button onClick={action} variant="primary">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

EmptyState.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  icon: PropTypes.elementType,
  action: PropTypes.func,
  actionLabel: PropTypes.string,
};

export default EmptyState;
