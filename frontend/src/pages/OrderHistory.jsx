import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronRight, Filter } from 'lucide-react';
import { getOrders } from '../api/orderService';
import { useAuth } from '../context/AuthContext';
import OrderStatusBadge from '../components/OrderStatusBadge';
import { OrderCardSkeleton } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';
import { formatPrice } from '../utils/formatPrice';

function OrderHistory() {
  const { isAuthenticated } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (!isAuthenticated) return;
    let active = true;
    setLoading(true);
    getOrders()
      .then((data) => {
        if (active) setOrders(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="p-20 text-center">
        Please <Link to="/login" className="text-blue-600 font-bold hover:underline">Login</Link> to view your orders.
      </div>
    );
  }

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(o => {
        if (filter === 'active') return ['pending', 'confirmed', 'processing', 'shipped'].includes(o.status);
        if (filter === 'completed') return o.status === 'delivered';
        if (filter === 'cancelled') return ['cancelled', 'returned'].includes(o.status);
        return true;
      });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Sidebar Filters */}
        <div className="w-full md:w-64 shrink-0 bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Filter size={18} /> Filters
          </h2>
          <div className="space-y-3">
            {[
              { id: 'all', label: 'All Orders' },
              { id: 'active', label: 'Active Orders' },
              { id: 'completed', label: 'Completed' },
              { id: 'cancelled', label: 'Cancelled / Returned' },
            ].map((f) => (
              <label key={f.id} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="orderFilter"
                  checked={filter === f.id}
                  onChange={() => setFilter(f.id)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className={`text-sm ${filter === f.id ? 'font-semibold text-blue-600' : 'text-gray-600 group-hover:text-blue-600'}`}>
                  {f.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Order List */}
        <div className="flex-1 min-w-0 w-full space-y-4">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => <OrderCardSkeleton key={i} />)
          ) : filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Order Placed</p>
                      <p className="font-semibold text-gray-900">{new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Total</p>
                      <p className="font-semibold text-gray-900">{formatPrice(order.total)}</p>
                    </div>
                  </div>
                  <div className="text-sm text-right">
                    <p className="text-gray-500">Order ID</p>
                    <p className="font-semibold text-gray-900">{order.id}</p>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex justify-between items-start mb-4">
                    <OrderStatusBadge status={order.status} />
                    {order.status === 'shipped' && order.trackingId && (
                      <span className="text-xs text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded">
                        Tracking: {order.trackingId}
                      </span>
                    )}
                  </div>

                  <div className="space-y-4">
                    {order.items.map((item) => (
                      <Link 
                        key={item.productId} 
                        to={`/products/${item.productId}`}
                        className="flex items-center gap-4 group"
                      >
                        <div className="w-20 h-20 shrink-0 border border-gray-200 rounded-lg p-1 bg-white">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-contain"
                            onError={(e) => { e.target.src = '/images/placeholder.png'; }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                            {item.name}
                          </h3>
                          {item.variant && <p className="text-xs text-gray-500 mt-1">{item.variant}</p>}
                          <div className="flex items-center gap-4 mt-2">
                            <span className="font-bold text-gray-900">{formatPrice(item.price)}</span>
                            <span className="text-sm text-gray-500">Qty: {item.quantity}</span>
                          </div>
                        </div>
                        <ChevronRight className="text-gray-400 group-hover:text-blue-600 shrink-0 hidden sm:block" size={20} />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 min-h-[400px] flex items-center justify-center">
              <EmptyState 
                icon={Package}
                title="No orders found"
                description={filter === 'all' ? "You haven't placed any orders yet." : `You have no ${filter} orders.`}
                action={() => window.location.href = '/products'}
                actionLabel="Start Shopping"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default OrderHistory;
