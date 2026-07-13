import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  User,
  Package,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Store,
} from 'lucide-react';
import SearchBar from './SearchBar';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

function Navbar() {
  const { totalItems } = useCart();
  const { user, isAuthenticated, isSeller, isAdmin, logout } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    addToast('Logged out successfully', 'success');
    navigate('/');
    setDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 shadow-nav" role="banner">
      {/* Main nav bar */}
      <nav
        className="bg-blue-600 text-white"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-3 md:px-6 h-16 flex items-center gap-3 md:gap-6">
          {/* Logo */}
          <Link
            to="/"
            className="shrink-0 flex flex-col leading-tight"
            aria-label="Shopkart home"
          >
            <span className="text-xl md:text-2xl font-extrabold tracking-tight text-white italic">
              Shop<span className="text-yellow-300">kart</span>
            </span>
            <span className="text-[9px] text-blue-200 font-medium -mt-0.5 hidden md:block">
              Explore Plus ✦
            </span>
          </Link>

          {/* Search — hidden on mobile */}
          <div className="flex-1 hidden md:block">
            <SearchBar />
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 md:gap-4 ml-auto md:ml-0 shrink-0">
            {/* Login/Account */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen((o) => !o)}
                  className="flex items-center gap-1.5 hover:bg-blue-700 px-3 py-2 rounded-md transition-colors text-sm font-semibold"
                  aria-haspopup="true"
                  aria-expanded={dropdownOpen}
                  id="account-menu-btn"
                >
                  <User size={18} aria-hidden="true" />
                  <span className="hidden md:inline max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
                  <ChevronDown size={14} className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>

                {dropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setDropdownOpen(false)}
                      aria-hidden="true"
                    />
                    <div
                      className="absolute right-0 top-full mt-1 w-52 bg-white rounded-xl shadow-xl py-1 z-20 text-gray-700"
                      role="menu"
                      aria-labelledby="account-menu-btn"
                    >
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="font-semibold text-sm text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-gray-50 text-sm transition-colors"
                        role="menuitem"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <User size={15} aria-hidden="true" /> My Profile
                      </Link>
                      <Link
                        to="/orders"
                        className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-gray-50 text-sm transition-colors"
                        role="menuitem"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <Package size={15} aria-hidden="true" /> My Orders
                      </Link>
                      {isSeller && (
                        <Link
                          to="/seller/dashboard"
                          className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-gray-50 text-sm transition-colors"
                          role="menuitem"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <LayoutDashboard size={15} aria-hidden="true" /> Seller Dashboard
                        </Link>
                      )}
                      {isAdmin && (
                        <Link
                          to="/admin/dashboard"
                          className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-gray-50 text-sm transition-colors"
                          role="menuitem"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <LayoutDashboard size={15} aria-hidden="true" /> Admin Dashboard
                        </Link>
                      )}
                      <hr className="my-1 border-gray-100" />
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-red-50 text-sm text-red-500 w-full text-left transition-colors"
                        role="menuitem"
                      >
                        <LogOut size={15} aria-hidden="true" /> Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-1.5 hover:bg-blue-700 px-3 py-2 rounded-md transition-colors text-sm font-semibold"
              >
                <User size={18} aria-hidden="true" />
                <span className="hidden md:inline">Login</span>
              </Link>
            )}

            {/* Seller link */}
            <Link
              to={isSeller ? '/seller/dashboard' : '/login'}
              className="items-center gap-1.5 hover:bg-blue-700 px-3 py-2 rounded-md transition-colors text-sm font-semibold hidden md:flex"
              aria-label="Become a seller"
            >
              <Store size={18} aria-hidden="true" />
              <span>Seller</span>
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative flex items-center gap-1.5 hover:bg-blue-700 px-3 py-2 rounded-md transition-colors text-sm font-semibold"
              aria-label={`Cart, ${totalItems} items`}
            >
              <ShoppingCart size={20} aria-hidden="true" />
              {totalItems > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 bg-yellow-400 text-blue-900 text-[10px] font-extrabold rounded-full min-w-[18px] h-[18px] flex items-center justify-center"
                  aria-hidden="true"
                >
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
              <span className="hidden md:inline">Cart</span>
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden hover:bg-blue-700 p-2 rounded-md"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden px-3 pb-3">
          <SearchBar />
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg z-30">
          <nav className="px-4 py-3 space-y-1" aria-label="Mobile navigation">
            {isAuthenticated && (
              <>
                <div className="py-2 px-3 bg-blue-50 rounded-lg mb-2">
                  <p className="font-semibold text-gray-900 text-sm">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  <User size={16} /> My Profile
                </Link>
                <Link
                  to="/orders"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  <Package size={16} /> My Orders
                </Link>
                {isSeller && (
                  <Link
                    to="/seller/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    <LayoutDashboard size={16} /> Seller Dashboard
                  </Link>
                )}
                {isAdmin && (
                  <Link
                    to="/admin/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    <LayoutDashboard size={16} /> Admin Dashboard
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 rounded-lg w-full text-left"
                >
                  <LogOut size={16} /> Logout
                </button>
              </>
            )}
            {!isAuthenticated && (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-blue-600 hover:bg-blue-50 rounded-lg"
              >
                <User size={16} /> Login / Register
              </Link>
            )}
          </nav>
        </div>
      )}

      {/* Category strip */}
      <div className="bg-blue-700 text-white text-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex gap-6 overflow-x-auto scrollbar-hide" aria-label="Category navigation">
            {['Electronics', 'Fashion', 'Home & Furniture', 'Appliances', 'Books', 'Sports', 'Beauty', 'Toys'].map(
              (cat) => (
                <Link
                  key={cat}
                  to={`/products?search=${cat}`}
                  className="py-2 shrink-0 hover:text-yellow-300 transition-colors font-medium"
                >
                  {cat}
                </Link>
              )
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
