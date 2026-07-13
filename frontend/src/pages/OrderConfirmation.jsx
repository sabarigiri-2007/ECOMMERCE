import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Package } from 'lucide-react';
import { getOrderById } from '../api/orderService';
import Button from '../components/Button';
import { formatPrice } from '../utils/formatPrice';

function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrderById(id)
      .then(setOrder)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="p-20 text-center">Loading...</div>;
  if (!order) return <div className="p-20 text-center">Order not found</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 text-center">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle size={40} className="text-green-600" aria-hidden="true" />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h1>
        <p className="text-gray-600 mb-6">
          Thank you for shopping with us. Your order ID is <span className="font-bold text-gray-900">{order.id}</span>
        </p>

        <div className="w-full bg-gray-50 rounded-xl p-6 text-left mb-8">
          <h3 className="font-bold text-gray-900 mb-4">Order Summary</h3>
          <div className="space-y-3">
            {order.items.map((item) => (
              <div key={item.productId} className="flex justify-between items-center text-sm">
                <div className="flex gap-3 items-center">
                  <span className="text-gray-500">{item.quantity}x</span>
                  <span className="font-medium text-gray-800 line-clamp-1">{item.name}</span>
                </div>
                <span className="font-semibold text-gray-900 shrink-0">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
            <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between items-center font-bold">
              <span>Total Paid ({order.paymentMethod})</span>
              <span className="text-lg">{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center w-full">
          <Link to={`/orders`} className="flex-1">
            <Button variant="outline" size="lg" fullWidth>
              <Package size={18} /> View Orders
            </Button>
          </Link>
          <Link to="/" className="flex-1">
            <Button variant="primary" size="lg" fullWidth>
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;
