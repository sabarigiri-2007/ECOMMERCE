import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { placeOrder } from '../api/orderService';
import { addAddress } from '../api/authService';
import AddressCard from '../components/AddressCard';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { formatPrice } from '../utils/formatPrice';

function Checkout() {
  const { user, updateUser, isAuthenticated } = useAuth();
  const { items, totalPrice, subtotal, shipping } = useCart();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [selectedAddress, setSelectedAddress] = useState(
    user?.addresses?.find((a) => a.isDefault)?.id || user?.addresses?.[0]?.id || null
  );
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [placing, setPlacing] = useState(false);

  const [isAddressModalOpen, setAddressModalOpen] = useState(false);
  const [addressForm, setAddressForm] = useState({
    name: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '', type: 'Home'
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/checkout');
    } else if (items.length === 0) {
      navigate('/cart');
    }
  }, [isAuthenticated, items.length, navigate]);

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      const updatedUser = await addAddress(addressForm);
      updateUser(updatedUser);
      setAddressModalOpen(false);
      setAddressForm({ name: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '', type: 'Home' });
      addToast('Address added successfully', 'success');
      if (updatedUser.addresses && updatedUser.addresses.length > 0) {
        setSelectedAddress(updatedUser.addresses[updatedUser.addresses.length - 1].id);
      }
    } catch (err) {
      addToast('Failed to add address', 'error');
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      addToast('Please select a delivery address', 'warning');
      return;
    }
    
    setPlacing(true);
    try {
      const address = user.addresses.find((a) => a.id === selectedAddress);
      const order = await placeOrder({
        items,
        shippingAddress: address,
        paymentMethod,
      });
      navigate(`/order-confirmation/${order.id}`, { replace: true });
    } catch (err) {
      addToast('Failed to place order. Try again.', 'error');
      setPlacing(false);
    }
  };

  if (!user || items.length === 0) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Col: Steps */}
        <div className="flex-1 space-y-4">
          {/* Step 1: Login */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 md:p-6">
            <div className="flex items-center gap-3">
              <span className="bg-gray-100 text-gray-500 font-bold px-2.5 py-0.5 rounded text-sm">1</span>
              <h3 className="text-gray-500 font-bold uppercase tracking-wide text-sm">Login</h3>
              <span className="ml-auto text-sm font-semibold text-gray-800">{user.name}</span>
            </div>
          </div>

          {/* Step 2: Address */}
          <div className="bg-white rounded-lg shadow-sm border border-blue-500 overflow-hidden">
            <div className="bg-blue-500 text-white p-4 flex items-center gap-3">
              <span className="bg-white text-blue-600 font-bold px-2.5 py-0.5 rounded text-sm">2</span>
              <h3 className="font-bold uppercase tracking-wide text-sm">Delivery Address</h3>
            </div>
            <div className="p-4 md:p-6">
              {user.addresses?.length > 0 ? (
                <div className="space-y-4">
                  {user.addresses.map((addr) => (
                    <AddressCard
                      key={addr.id}
                      address={addr}
                      selectable
                      selected={selectedAddress === addr.id}
                      onSelect={() => setSelectedAddress(addr.id)}
                    />
                  ))}
                  <button onClick={() => setAddressModalOpen(true)} className="text-blue-600 font-semibold text-sm hover:underline mt-2">
                    + Add a new address
                  </button>
                </div>
              ) : (
                <div className="text-center py-6">
                  <p className="text-gray-600 mb-4">No saved addresses found.</p>
                  <Button variant="primary" onClick={() => setAddressModalOpen(true)}>Add Address</Button>
                </div>
              )}
            </div>
          </div>

          {/* Step 3: Payment */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gray-50 p-4 border-b border-gray-100 flex items-center gap-3">
              <span className="bg-gray-200 text-gray-600 font-bold px-2.5 py-0.5 rounded text-sm">3</span>
              <h3 className="text-gray-800 font-bold uppercase tracking-wide text-sm">Payment Options</h3>
            </div>
            <div className="p-4 md:p-6 space-y-3">
              {['UPI', 'Credit / Debit / ATM Card', 'Net Banking', 'Cash on Delivery'].map((method) => (
                <label
                  key={method}
                  className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === method ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="font-semibold text-gray-800">{method}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Order Summary */}
        <div className="w-full lg:w-96 shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 sticky top-24">
            <h3 className="uppercase tracking-wide font-bold text-gray-500 border-b border-gray-100 p-4 md:p-6 text-sm">
              Price Details
            </h3>
            <div className="p-4 md:p-6 space-y-4 text-base">
              <div className="flex justify-between">
                <span className="text-gray-600">Price ({items.length} items)</span>
                <span className="font-semibold text-gray-800">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery Charges</span>
                <span className="font-semibold text-green-600">
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </span>
              </div>
              <div className="border-t border-dashed border-gray-300 my-4" />
              <div className="flex justify-between text-xl font-bold text-gray-900">
                <span>Amount Payable</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 rounded-b-xl">
              <Button
                variant="primary"
                size="xl"
                fullWidth
                loading={placing}
                onClick={handlePlaceOrder}
                className="!bg-[#fb641b] hover:!bg-[#e55b18]"
              >
                Place Order
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Add Address Modal */}
      <Modal isOpen={isAddressModalOpen} onClose={() => setAddressModalOpen(false)} title="Add Address" size="md">
        <form onSubmit={handleAddAddress} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Name</label>
              <input required type="text" value={addressForm.name} onChange={e => setAddressForm({...addressForm, name: e.target.value})} className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Phone</label>
              <input required type="tel" value={addressForm.phone} onChange={e => setAddressForm({...addressForm, phone: e.target.value})} className="w-full p-2 border rounded" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Address Line 1</label>
            <input required type="text" value={addressForm.line1} onChange={e => setAddressForm({...addressForm, line1: e.target.value})} className="w-full p-2 border rounded" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Address Line 2 (Optional)</label>
            <input type="text" value={addressForm.line2} onChange={e => setAddressForm({...addressForm, line2: e.target.value})} className="w-full p-2 border rounded" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">City</label>
              <input required type="text" value={addressForm.city} onChange={e => setAddressForm({...addressForm, city: e.target.value})} className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">State</label>
              <input required type="text" value={addressForm.state} onChange={e => setAddressForm({...addressForm, state: e.target.value})} className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Pincode</label>
              <input required type="text" value={addressForm.pincode} onChange={e => setAddressForm({...addressForm, pincode: e.target.value})} className="w-full p-2 border rounded" />
            </div>
          </div>
          <div className="pt-2">
            <Button type="submit" variant="primary" fullWidth>Save Address</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default Checkout;
