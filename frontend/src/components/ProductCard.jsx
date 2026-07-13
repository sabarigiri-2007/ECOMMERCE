import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import { useState } from 'react';
import RatingStars from './RatingStars';
import PriceTag from './PriceTag';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const PLACEHOLDER = '/images/placeholder.png';

function ProductCard({ product }) {
  const { addToCart, isInCart } = useCart();
  const { addToast } = useToast();
  const [imgSrc, setImgSrc] = useState(product.images?.[0] || PLACEHOLDER);
  const [adding, setAdding] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const inCart = isInCart(product.id);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    try {
      await addToCart(product);
      addToast(`${product.name} added to cart!`, 'success');
    } catch {
      addToast('Failed to add to cart', 'error');
    } finally {
      setAdding(false);
    }
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlisted((prev) => !prev);
    addToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist!', 'success');
  };

  return (
    <article className="product-card bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 flex flex-col h-full">
      <Link to={`/products/${product.id}`} className="block relative group">
        {/* Discount badge */}
        {product.discount > 0 && (
          <div className="absolute top-2 left-2 z-10 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded">
            {product.discount}% OFF
          </div>
        )}

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          className="absolute top-2 right-2 z-10 w-8 h-8 bg-white rounded-full shadow flex items-center justify-center hover:scale-110 transition-transform"
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            size={16}
            className={wishlisted ? 'text-red-500 fill-red-500' : 'text-gray-400'}
          />
        </button>

        {/* Product image */}
        <div className="w-full h-[200px] overflow-hidden bg-gray-50 flex items-center justify-center">
          <img
            src={imgSrc}
            alt={product.name}
            width={300}
            height={200}
            loading="lazy"
            onError={() => setImgSrc(PLACEHOLDER)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      <div className="p-3 flex flex-col flex-1">
        {/* Brand */}
        <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-1">
          {product.brand}
        </p>

        {/* Name */}
        <Link to={`/products/${product.id}`} className="block">
          <h3 className="text-sm font-medium text-gray-800 line-clamp-2 hover:text-blue-600 transition-colors mb-1.5">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mb-2">
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} size="sm" />
        </div>

        {/* Price */}
        <div className="mt-auto">
          <PriceTag price={product.price} originalPrice={product.originalPrice} discount={product.discount} size="sm" />
        </div>

        {/* Seller */}
        <p className="text-xs text-gray-400 mt-1 line-clamp-1">by {product.sellerName}</p>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          disabled={adding}
          className={`mt-3 w-full py-2 text-sm font-semibold rounded-md flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer ${
            inCart
              ? 'bg-green-600 text-white hover:bg-green-700'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          } disabled:opacity-60 disabled:cursor-not-allowed`}
          aria-label={inCart ? 'Go to cart' : `Add ${product.name} to cart`}
        >
          {adding ? (
            <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full spin" />
          ) : (
            <ShoppingCart size={16} />
          )}
          {inCart ? 'Added to Cart' : 'Add to Cart'}
        </button>
      </div>
    </article>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    brand: PropTypes.string,
    images: PropTypes.arrayOf(PropTypes.string),
    price: PropTypes.number.isRequired,
    originalPrice: PropTypes.number,
    discount: PropTypes.number,
    rating: PropTypes.number,
    reviewCount: PropTypes.number,
    sellerName: PropTypes.string,
  }).isRequired,
};

export default ProductCard;
