import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import PropTypes from 'prop-types';

function SearchBar({ placeholder = 'Search for products, brands and more', className = '' }) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query.trim())}`);
      setFocused(false);
      inputRef.current?.blur();
    }
  };

  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <form
      onSubmit={handleSearch}
      className={`relative flex items-center ${className}`}
      role="search"
      aria-label="Product search"
    >
      <div
        className={`flex items-center w-full bg-white rounded-md overflow-hidden transition-shadow ${
          focused ? 'shadow-lg ring-2 ring-blue-400' : 'shadow-sm'
        }`}
      >
        <Search
          size={18}
          className="ml-3 text-gray-400 shrink-0"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className="flex-1 px-3 py-2.5 text-sm text-gray-800 bg-transparent outline-none placeholder:text-gray-400"
          aria-label="Search products"
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="px-2 text-gray-400 hover:text-gray-600"
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
        <button
          type="submit"
          className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-4 py-2.5 text-sm transition-colors shrink-0 cursor-pointer"
          aria-label="Submit search"
        >
          Search
        </button>
      </div>
    </form>
  );
}

SearchBar.propTypes = {
  placeholder: PropTypes.string,
  className: PropTypes.string,
};

export default SearchBar;
