import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getAdminOrders } from '../api/adminService';
import { formatPrice } from '../utils/formatPrice';

function AdminDashboard() {
  const { user, isAdmin, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated || !isAdmin) {
      navigate('/');
      return;
    }
    
    getAdminOrders()
      .then(setOrders)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [isAuthenticated, isAdmin, navigate]);

  if (!isAdmin) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <ShieldCheck className="text-blue-600" /> Admin Dashboard
          </h1>
          <p className="text-gray-500 mt-1">View all orders received across the platform.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-4 font-semibold text-gray-700 text-sm">Order ID</th>
                <th className="p-4 font-semibold text-gray-700 text-sm">Customer</th>
                <th className="p-4 font-semibold text-gray-700 text-sm">Date</th>
                <th className="p-4 font-semibold text-gray-700 text-sm">Total</th>
                <th className="p-4 font-semibold text-gray-700 text-sm">Status</th>
                <th className="p-4 font-semibold text-gray-700 text-sm">Payment</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" className="p-8 text-center text-gray-500">Loading orders...</td></tr>
              ) : orders.length === 0 ? (
                <tr><td colSpan="6" className="p-8 text-center text-gray-500">No orders received yet.</td></tr>
              ) : (
                orders.map((o) => (
                  <tr key={o._id || o.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-4 text-sm font-medium text-gray-900">{o._id || o.id}</td>
                    <td className="p-4 text-sm text-gray-700">
                      {o.shippingAddress?.name || 'Unknown'}
                    </td>
                    <td className="p-4 text-sm text-gray-700">
                      {new Date(o.createdAt).toLocaleDateString()}
                    </td>
                    <td className="p-4 font-semibold text-gray-900">{formatPrice(o.total)}</td>
                    <td className="p-4">
                      <span className="px-2 py-1 rounded text-xs font-semibold bg-blue-100 text-blue-700">
                        {o.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${o.paymentStatus === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {o.paymentMethod || 'UPI'} - {o.paymentStatus}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
