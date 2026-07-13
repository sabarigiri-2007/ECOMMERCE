import PropTypes from 'prop-types';
import { MapPin, Phone, Edit2, Trash2, CheckCircle } from 'lucide-react';

function AddressCard({ address, onEdit, onDelete, selectable = false, selected = false, onSelect }) {
  return (
    <div
      className={`border-2 rounded-xl p-4 transition-all ${
        selectable
          ? selected
            ? 'border-blue-500 bg-blue-50 shadow-md'
            : 'border-gray-200 bg-white hover:border-blue-300 cursor-pointer'
          : 'border-gray-200 bg-white'
      }`}
      onClick={selectable ? onSelect : undefined}
      role={selectable ? 'radio' : undefined}
      aria-checked={selectable ? selected : undefined}
      aria-label={`${address.type} address: ${address.line1}, ${address.city}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
              {address.type || 'Home'}
            </span>
            {address.isDefault && (
              <span className="text-xs font-semibold text-blue-600 flex items-center gap-1">
                <CheckCircle size={12} /> Default
              </span>
            )}
            {selectable && selected && (
              <CheckCircle size={16} className="text-blue-600 ml-auto" aria-hidden="true" />
            )}
          </div>

          <p className="font-semibold text-gray-800">{address.name}</p>

          <div className="flex items-start gap-1.5 mt-1 text-sm text-gray-600">
            <MapPin size={14} className="mt-0.5 shrink-0 text-gray-400" aria-hidden="true" />
            <span>
              {address.line1}
              {address.line2 ? `, ${address.line2}` : ''},{' '}
              {address.city}, {address.state} — {address.pincode}
            </span>
          </div>

          <div className="flex items-center gap-1.5 mt-1 text-sm text-gray-600">
            <Phone size={13} className="text-gray-400" aria-hidden="true" />
            <span>{address.phone}</span>
          </div>
        </div>

        {/* Actions */}
        {(onEdit || onDelete) && !selectable && (
          <div className="flex gap-2 shrink-0">
            {onEdit && (
              <button
                onClick={() => onEdit(address)}
                className="text-blue-500 hover:text-blue-700 p-1.5 rounded hover:bg-blue-50"
                aria-label="Edit address"
              >
                <Edit2 size={15} />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(address.id)}
                className="text-red-400 hover:text-red-600 p-1.5 rounded hover:bg-red-50"
                aria-label="Delete address"
              >
                <Trash2 size={15} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

AddressCard.propTypes = {
  address: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string,
    phone: PropTypes.string,
    line1: PropTypes.string,
    line2: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
    pincode: PropTypes.string,
    type: PropTypes.string,
    isDefault: PropTypes.bool,
  }).isRequired,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  selectable: PropTypes.bool,
  selected: PropTypes.bool,
  onSelect: PropTypes.func,
};

export default AddressCard;
