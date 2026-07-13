import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { updateProfile, addAddress, removeAddress } from '../api/authService';
import Button from '../components/Button';
import AddressCard from '../components/AddressCard';
import { User, MapPin, Plus } from 'lucide-react';
import Modal from '../components/Modal';

function Profile() {
  const { user, updateUser, isAuthenticated } = useAuth();
  const { addToast } = useToast();
  
  const [activeTab, setActiveTab] = useState('info'); // info | addresses
  const [isEditingInfo, setIsEditingInfo] = useState(false);
  const [formData, setFormData] = useState({ name: user?.name || '', phone: user?.phone || '' });
  
  const [isAddressModalOpen, setAddressModalOpen] = useState(false);
  const [addressForm, setAddressForm] = useState({
    name: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '', type: 'Home'
  });

  if (!isAuthenticated || !user) return <div className="p-20 text-center">Please log in to view profile.</div>;

  const handleUpdateInfo = async (e) => {
    e.preventDefault();
    try {
      const updated = await updateProfile(formData);
      updateUser(updated);
      setIsEditingInfo(false);
      addToast('Profile updated successfully', 'success');
    } catch (err) {
      addToast('Failed to update profile', 'error');
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      const updated = await addAddress(addressForm);
      updateUser(updated);
      setAddressModalOpen(false);
      setAddressForm({ name: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '', type: 'Home' });
      addToast('Address added successfully', 'success');
    } catch (err) {
      addToast('Failed to add address', 'error');
    }
  };

  const handleDeleteAddress = async (id) => {
    if (!window.confirm('Delete this address?')) return;
    try {
      const updated = await removeAddress(id);
      updateUser(updated);
      addToast('Address removed', 'success');
    } catch (err) {
      addToast('Failed to remove address', 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <div className="w-full md:w-72 shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4 flex items-center gap-4">
            <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
            <div>
              <p className="text-xs text-gray-500">Hello,</p>
              <p className="font-bold text-gray-900">{user.name}</p>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <button
              onClick={() => setActiveTab('info')}
              className={`w-full flex items-center gap-3 px-6 py-4 text-left font-semibold transition-colors ${
                activeTab === 'info' ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <User size={18} /> Profile Information
            </button>
            <div className="border-t border-gray-100" />
            <button
              onClick={() => setActiveTab('addresses')}
              className={`w-full flex items-center gap-3 px-6 py-4 text-left font-semibold transition-colors ${
                activeTab === 'addresses' ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <MapPin size={18} /> Manage Addresses
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
          {activeTab === 'info' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Personal Information</h2>
                {!isEditingInfo && (
                  <button onClick={() => setIsEditingInfo(true)} className="text-blue-600 font-semibold hover:underline">
                    Edit
                  </button>
                )}
              </div>
              
              {isEditingInfo ? (
                <form onSubmit={handleUpdateInfo} className="max-w-md space-y-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 border rounded focus:ring-1 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Mobile Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2 border rounded focus:ring-1 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button type="submit" variant="primary">Save</Button>
                    <Button variant="ghost" onClick={() => setIsEditingInfo(false)}>Cancel</Button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Full Name</p>
                    <p className="font-semibold text-gray-900">{user.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Email Address</p>
                    <p className="font-semibold text-gray-900">{user.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Mobile Number</p>
                    <p className="font-semibold text-gray-900">{user.phone || 'Not added'}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'addresses' && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Manage Addresses</h2>
              
              <button
                onClick={() => setAddressModalOpen(true)}
                className="w-full border-2 border-dashed border-gray-300 rounded-lg p-4 flex items-center justify-center gap-2 text-blue-600 font-semibold hover:border-blue-500 hover:bg-blue-50 transition-colors mb-6"
              >
                <Plus size={18} /> ADD A NEW ADDRESS
              </button>

              <div className="grid grid-cols-1 gap-4">
                {user.addresses?.map(addr => (
                  <AddressCard 
                    key={addr.id} 
                    address={addr} 
                    onDelete={handleDeleteAddress} 
                  />
                ))}
              </div>
            </div>
          )}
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

export default Profile;
