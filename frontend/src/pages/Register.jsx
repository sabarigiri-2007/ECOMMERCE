import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Button from '../components/Button';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer');
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const redirect = searchParams.get('redirect') || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register({ name, email, password, role });
      addToast('Account created successfully!', 'success');
      navigate(redirect);
    } catch (err) {
      addToast(err.message || 'Registration failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12 bg-gray-50">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg overflow-hidden flex">
        {/* Left Col - Graphic */}
        <div className="hidden md:flex flex-col justify-between w-2/5 bg-blue-600 text-white p-10 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Looks like you're new here!</h2>
            <p className="text-blue-100 text-lg">Sign up with your details to get started</p>
          </div>
          <div className="absolute -bottom-20 -right-20 opacity-20 pointer-events-none">
            <svg width="300" height="300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </div>
        </div>

        {/* Right Col - Form */}
        <div className="w-full md:w-3/5 p-8 md:p-12">
          <form onSubmit={handleSubmit} className="flex flex-col h-full">
            <div className="space-y-5 flex-1">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
                  placeholder="Enter your name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
                  placeholder="Enter Email"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
                  placeholder="Create Password (min 6 chars)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">I want to register as a:</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="role" 
                      value="customer" 
                      checked={role === 'customer'} 
                      onChange={(e) => setRole(e.target.value)}
                      className="text-blue-600 focus:ring-blue-500" 
                    />
                    <span>Customer</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="role" 
                      value="seller" 
                      checked={role === 'seller'} 
                      onChange={(e) => setRole(e.target.value)}
                      className="text-blue-600 focus:ring-blue-500" 
                    />
                    <span>Seller</span>
                  </label>
                </div>
              </div>
              
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={loading}
                className="!bg-[#fb641b] hover:!bg-[#e55b18] mt-6"
              >
                Continue
              </Button>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 text-center">
              <Link to={`/login?redirect=${encodeURIComponent(redirect)}`} className="bg-white text-blue-600 font-semibold text-sm hover:underline border-none">
                Existing User? Log in
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
