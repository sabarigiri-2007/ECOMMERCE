import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import QuantitySelector from '../components/QuantitySelector';
import EmptyState from '../components/EmptyState';
import { formatPrice } from '../utils/formatPrice';
import Button from '../components/Button';
import { ProductCardSkeleton } from '../components/Skeleton';

const PLACEHOLDER = '/images/placeholder.png';

function Cart() {
  const { items, loading, subtotal, shipping, totalPrice, totalItems, updateQuantity, removeFromCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (isAuthenticated) {
      navigate('/checkout');
    } else {
      navigate('/login?redirect=/checkout');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <ProductCardSkeleton />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-white m-4 md:m-8 rounded-xl shadow-sm border border-gray-100 min-h-[500px] flex items-center justify-center">
        <EmptyState
          icon={ShoppingCart}
          title="Your cart is empty!"
          description="Add items to it now."
          action={() => navigate('/products')}
          actionLabel="Shop Now"
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8" aria-labelledby="cart-heading">
      <h1 id="cart-heading" className="sr-only">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Cart Items List */}
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 md:p-6 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">
              My Cart ({totalItems} {totalItems === 1 ? 'Item' : 'Items'})
            </h2>
          </div>

          <div className="divide-y divide-gray-100">
            {items.map((item) => (
              <div key={item.id} className="p-4 md:p-6 flex flex-col sm:flex-row gap-4 md:gap-6">
                {/* Image */}
                <Link to={`/products/${item.productId}`} className="shrink-0 mx-auto sm:mx-0">
                  <div className="w-32 h-32 md:w-40 md:h-40 border border-gray-200 rounded-lg overflow-hidden p-2">
                    <img
                      src={item.image || PLACEHOLDER}
                      alt={item.name}
                      className="w-full h-full object-contain"
                      onError={(e) => { e.target.src = PLACEHOLDER; }}
                    />
                  </div>
                </Link>

                {/* Details */}
                <div className="flex-1 flex flex-col">
                  <Link
                    to={`/products/${item.productId}`}
                    className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors mb-1"
                  >
                    {item.name}
                  </Link>
                  <p className="text-sm text-gray-500 mb-2">Seller: {item.sellerName}</p>

                  {item.variant && (
                    <p className="text-sm text-gray-600 bg-gray-100 self-start px-2 py-0.5 rounded mb-3">
                      {item.variant}
                    </p>
                  )}

                  <div className="flex items-end gap-3 mb-4">
                    <span className="text-2xl font-bold text-gray-900">{formatPrice(item.price)}</span>
                  </div>

                  {/* Actions */}
                  <div className="mt-auto flex items-center gap-6">
                    <QuantitySelector
                      quantity={item.quantity}
                      onChange={(q) => updateQuantity(item.id, q)}
                      max={10}
                    />
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-900 font-semibold hover:text-red-500 uppercase tracking-wide text-sm transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-gray-50 flex items-center justify-end border-t border-gray-100 lg:hidden">
            <Button
              variant="primary"
              size="lg"
              className="!bg-[#fb641b] hover:!bg-[#e55b18] w-full sm:w-auto px-12"
              onClick={handleCheckout}
            >
              Place Order
            </Button>
          </div>
        </div>

        {/* Price Details Sidebar */}
        <div className="w-full lg:w-96 shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 sticky top-24">
            <h3 className="uppercase tracking-wide font-bold text-gray-500 border-b border-gray-100 p-4 md:p-6 text-sm">
              Price Details
            </h3>
            <div className="p-4 md:p-6 space-y-4">
              <div className="flex justify-between text-base">
                <span className="text-gray-600">Price ({totalItems} items)</span>
                <span className="font-semibold text-gray-800">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-base">
                <span className="text-gray-600">Delivery Charges</span>
                <span className="font-semibold text-green-600">
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </span>
              </div>
              
              <div className="border-t border-dashed border-gray-300 my-4" />
              
              <div className="flex justify-between text-xl font-bold text-gray-900">
                <span>Total Amount</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              
              <div className="border-t border-dashed border-gray-300 my-4" />

              {shipping === 0 && (
                <p className="text-sm font-semibold text-green-600 text-center">
                  You are saving ₹40 on delivery charges!
                </p>
              )}
            </div>

            <div className="p-4 border-t border-gray-100">
              <Button
                variant="primary"
                size="xl"
                fullWidth
                className="!bg-[#fb641b] hover:!bg-[#e55b18] hidden lg:flex"
                onClick={handleCheckout}
              >
                Place Order
              </Button>
              
              <div className="flex items-center justify-center gap-2 mt-4 text-gray-500 text-sm font-medium">
                <ShieldCheck size={20} className="text-gray-400" />
                Safe and Secure Payments.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
