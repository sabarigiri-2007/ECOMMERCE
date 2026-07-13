import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, Zap, Shield, RotateCcw, Award } from 'lucide-react';
import { getProductById } from '../api/productService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import RatingStars from '../components/RatingStars';
import PriceTag from '../components/PriceTag';
import Button from '../components/Button';
import { ProductDetailSkeleton } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';
import { PackageX } from 'lucide-react';

const PLACEHOLDER = '/images/placeholder.png';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { addToast } = useToast();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [mainImage, setMainImage] = useState('');
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [adding, setAdding] = useState(false);
  const [buying, setBuying] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getProductById(id)
      .then((data) => {
        if (active) {
          setProduct(data);
          setMainImage(data.images?.[0] || PLACEHOLDER);
          if (data.variants?.length > 0) {
            setSelectedVariant(data.variants[0]);
          }
          document.title = `${data.name} | Shopkart`;
        }
      })
      .catch((err) => {
        if (active) setError(err.message || 'Product not found');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const price = selectedVariant ? selectedVariant.price : product?.price;
  const stock = selectedVariant ? selectedVariant.stock : product?.stock;
  const inStock = stock > 0;

  const handleAdd = async () => {
    if (!isAuthenticated) {
      addToast('Please login to add items to cart', 'warning');
      navigate(`/login?redirect=/products/${id}`);
      return;
    }
    setAdding(true);
    try {
      await addToCart(product, selectedVariant);
      addToast('Added to cart', 'success');
    } catch {
      addToast('Failed to add to cart', 'error');
    } finally {
      setAdding(false);
    }
  };

  const handleBuyNow = async () => {
    if (!isAuthenticated) {
      addToast('Please login to proceed', 'warning');
      navigate(`/login?redirect=/products/${id}`);
      return;
    }
    setBuying(true);
    try {
      await addToCart(product, selectedVariant);
      navigate('/checkout');
    } catch {
      addToast('Checkout failed', 'error');
      setBuying(false);
    }
  };

  if (loading) return <ProductDetailSkeleton />;
  if (error || !product) {
    return (
      <EmptyState
        icon={PackageX}
        title="Product Not Found"
        description="The product you are looking for does not exist or has been removed."
        action={() => navigate('/products')}
        actionLabel="Browse Products"
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6" aria-labelledby="product-title">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left: Images */}
        <div className="w-full lg:w-2/5 shrink-0 flex flex-col gap-4">
          <div className="border border-gray-200 rounded-xl overflow-hidden bg-white aspect-square flex items-center justify-center p-4">
            <img
              src={mainImage}
              alt={product.name}
              className="w-full h-full object-contain"
              onError={() => setMainImage(PLACEHOLDER)}
            />
          </div>
          {product.images?.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setMainImage(img)}
                  className={`w-16 h-16 shrink-0 border-2 rounded-md overflow-hidden bg-white ${
                    mainImage === img ? 'border-blue-500' : 'border-gray-200 hover:border-gray-300'
                  }`}
                  aria-label={`View image ${idx + 1}`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = PLACEHOLDER;
                    }}
                  />
                </button>
              ))}
            </div>
          )}

          {/* Action buttons (Desktop) */}
          <div className="hidden lg:flex gap-3 mt-4">
            <Button
              variant="secondary"
              size="xl"
              fullWidth
              disabled={!inStock}
              loading={adding}
              onClick={handleAdd}
              className="!bg-[#ff9f00] hover:!bg-[#f09600] !text-white"
            >
              <ShoppingCart size={20} /> Add to Cart
            </Button>
            <Button
              variant="primary"
              size="xl"
              fullWidth
              disabled={!inStock}
              loading={buying}
              onClick={handleBuyNow}
              className="!bg-[#fb641b] hover:!bg-[#e55b18] !text-white"
            >
              <Zap size={20} /> Buy Now
            </Button>
          </div>
        </div>

        {/* Right: Details */}
        <div className="flex-1 min-w-0">
          <h1 id="product-title" className="text-xl md:text-2xl font-semibold text-gray-900 mb-2">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 mb-4">
            <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
            <span className="text-sm font-semibold text-blue-600">
              {product.rating >= 4.5 && 'Top Choice'}
            </span>
          </div>

          <div className="mb-6">
            <PriceTag price={price} originalPrice={product.originalPrice} discount={product.discount} size="lg" />
            <p className="text-sm text-gray-500 mt-1">Inclusive of all taxes</p>
          </div>

          {/* Variants */}
          {product.variants?.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">{product.variants[0].label}</h3>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={`px-4 py-2 text-sm font-medium rounded-md border-2 transition-colors ${
                      selectedVariant?.id === v.id
                        ? 'border-blue-600 text-blue-600 bg-blue-50'
                        : 'border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {v.value}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stock & Seller Info */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-100 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${inStock ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className="font-semibold text-gray-800">{inStock ? 'In Stock' : 'Out of Stock'}</span>
              {inStock && stock < 10 && (
                <span className="text-sm text-red-500 font-medium ml-2">Hurry, only {stock} left!</span>
              )}
            </div>
            <div className="text-sm text-gray-600 flex items-center gap-1">
              Sold by <span className="font-bold text-blue-600 cursor-pointer">{product.sellerName}</span>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 border-y border-gray-100 py-6 mb-6">
            <div className="flex flex-col items-center text-center gap-2">
              <Shield className="text-blue-500" size={24} />
              <span className="text-xs font-semibold text-gray-700">1 Year Warranty</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <RotateCcw className="text-blue-500" size={24} />
              <span className="text-xs font-semibold text-gray-700">7 Day Replace</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <Award className="text-blue-500" size={24} />
              <span className="text-xs font-semibold text-gray-700">Top Brand</span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Product Description</h2>
            <p className="text-gray-600 leading-relaxed text-sm">{product.description}</p>
          </div>

          {/* Reviews */}
          {product.reviews?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4">Customer Reviews</h2>
              <div className="space-y-4">
                {product.reviews.map((rev) => (
                  <div key={rev.id} className="border-b border-gray-100 pb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="bg-green-600 text-white text-xs font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
                        {rev.rating} <RatingStars rating={1} size="sm" showCount={false} />
                      </div>
                      <span className="font-semibold text-sm text-gray-800">{rev.userName}</span>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{rev.comment}</p>
                    <div className="text-xs text-gray-400 flex items-center justify-between">
                      <span>{new Date(rev.date).toLocaleDateString('en-IN')}</span>
                      <span>{rev.helpful} people found this helpful</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile fixed bottom bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t p-3 flex gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-40">
        <Button
          variant="secondary"
          size="lg"
          fullWidth
          disabled={!inStock}
          loading={adding}
          onClick={handleAdd}
          className="!bg-[#ff9f00] hover:!bg-[#f09600] !text-white flex-1"
        >
          Add to Cart
        </Button>
        <Button
          variant="primary"
          size="lg"
          fullWidth
          disabled={!inStock}
          loading={buying}
          onClick={handleBuyNow}
          className="!bg-[#fb641b] hover:!bg-[#e55b18] !text-white flex-1"
        >
          Buy Now
        </Button>
      </div>
    </div>
  );
}

export default ProductDetail;
