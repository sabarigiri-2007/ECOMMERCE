import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PackagePlus, LayoutDashboard, Edit2, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getSellerProducts, addProduct, updateProduct, deleteProduct } from '../api/sellerService';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { formatPrice } from '../utils/formatPrice';

function SellerDashboard() {
  const { user, isSeller, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '', brand: '', category: 'Electronics', price: '', originalPrice: '', stock: '', description: '', imageUrl: ''
  });

  useEffect(() => {
    if (!isAuthenticated || !isSeller) {
      navigate('/');
      return;
    }
    
    getSellerProducts(user.id)
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [isAuthenticated, isSeller, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        originalPrice: Number(formData.originalPrice),
        stock: Number(formData.stock),
        sellerId: user.id,
        sellerName: user.storeName || user.name,
        images: formData.imageUrl ? [formData.imageUrl] : [],
      };

      if (editingId) {
        const updatedProd = await updateProduct(editingId, payload);
        setProducts(products.map(p => p.id === editingId ? updatedProd : p));
        addToast('Product updated successfully', 'success');
      } else {
        const newProd = await addProduct(payload);
        setProducts([newProd, ...products]);
        addToast('Product added successfully', 'success');
      }

      setIsModalOpen(false);
      setEditingId(null);
      setFormData({ name: '', brand: '', category: 'Electronics', price: '', originalPrice: '', stock: '', description: '', imageUrl: '' });
    } catch (err) {
      addToast(editingId ? 'Failed to update product' : 'Failed to add product', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (p) => {
    setEditingId(p.id);
    setFormData({
      name: p.name,
      brand: p.brand,
      category: p.category,
      price: p.price,
      originalPrice: p.originalPrice,
      stock: p.stock,
      description: p.description,
      imageUrl: p.images?.[0] || ''
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await deleteProduct(id, user.id);
      setProducts(products.filter(p => p.id !== id));
      addToast('Product deleted', 'success');
    } catch (err) {
      addToast('Failed to delete product', 'error');
    }
  };

  if (!isSeller) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <LayoutDashboard /> Seller Dashboard
          </h1>
          <p className="text-gray-500 mt-1">Manage your store products and inventory.</p>
        </div>
        <Button variant="primary" onClick={() => { setEditingId(null); setFormData({ name: '', brand: '', category: 'Electronics', price: '', originalPrice: '', stock: '', description: '', imageUrl: '' }); setIsModalOpen(true); }}>
          <PackagePlus size={18} /> Add New Product
        </Button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-4 font-semibold text-gray-700 text-sm">Product</th>
                <th className="p-4 font-semibold text-gray-700 text-sm">Category</th>
                <th className="p-4 font-semibold text-gray-700 text-sm">Price</th>
                <th className="p-4 font-semibold text-gray-700 text-sm">Stock</th>
                <th className="p-4 font-semibold text-gray-700 text-sm text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="p-8 text-center text-gray-500">Loading products...</td></tr>
              ) : products.length === 0 ? (
                <tr><td colSpan="5" className="p-8 text-center text-gray-500">No products found. Start by adding one!</td></tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img src={p.images?.[0] || '/images/placeholder.png'} alt={p.name} className="w-12 h-12 rounded object-cover border" />
                        <div>
                          <p className="font-semibold text-sm text-gray-900 line-clamp-1">{p.name}</p>
                          <p className="text-xs text-gray-500">{p.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-gray-700">{p.category}</td>
                    <td className="p-4 font-semibold text-gray-900">{formatPrice(p.price)}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${p.stock > 10 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {p.stock} units
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button onClick={() => handleEdit(p)} className="text-blue-500 hover:text-blue-700 p-2" title="Edit"><Edit2 size={16} /></button>
                      <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:text-red-700 p-2" title="Delete"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setEditingId(null); setFormData({ name: '', brand: '', category: 'Electronics', price: '', originalPrice: '', stock: '', description: '', imageUrl: '' }); }} title={editingId ? "Edit Product" : "Add New Product"} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
              <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
              <input required type="text" value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full p-2 border rounded bg-white">
                <option>Electronics</option><option>Fashion</option><option>Home & Furniture</option>
                <option>Appliances</option><option>Books</option><option>Sports</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Stock Quantity</label>
              <input required type="number" min="0" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sale Price (₹)</label>
              <input required type="number" min="0" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Original Price (₹)</label>
              <input required type="number" min="0" value={formData.originalPrice} onChange={e => setFormData({...formData, originalPrice: e.target.value})} className="w-full p-2 border rounded" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Image URL (Optional)</label>
              <input type="url" placeholder="https://example.com/image.jpg" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} className="w-full p-2 border rounded" />
              <p className="text-xs text-gray-400 mt-1">If left blank, an automatic image will be generated based on the product name.</p>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea required rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full p-2 border rounded resize-none"></textarea>
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary" loading={isSubmitting}>{editingId ? "Update Product" : "Publish Product"}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default SellerDashboard;
