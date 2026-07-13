import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import {
  getCart,
  addToCart as apiAdd,
  updateCartItem as apiUpdate,
  removeFromCart as apiRemove,
  clearCart as apiClear,
} from '../api/cartService';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load cart on mount
  useEffect(() => {
    getCart()
      .then(setItems)
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const addToCart = useCallback(async (product, selectedVariant = null) => {
    const item = {
      productId: product.id,
      name: product.name,
      image: product.images?.[0] || '',
      price: selectedVariant ? selectedVariant.price : product.price,
      variant: selectedVariant ? selectedVariant.value : null,
      sellerId: product.sellerId,
      sellerName: product.sellerName,
    };
    const updated = await apiAdd(item);
    setItems(updated);
  }, []);

  const updateQuantity = useCallback(async (cartItemId, quantity) => {
    const updated = await apiUpdate(cartItemId, quantity);
    setItems(updated);
  }, []);

  const removeFromCart = useCallback(async (cartItemId) => {
    const updated = await apiRemove(cartItemId);
    setItems(updated);
  }, []);

  const clearCart = useCallback(async () => {
    const updated = await apiClear();
    setItems(updated);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 500 ? 0 : 40;
  const totalPrice = subtotal + shipping;

  const isInCart = useCallback(
    (productId) => items.some((i) => i.productId === productId),
    [items]
  );

  const value = useMemo(() => ({
    items,
    loading,
    totalItems,
    subtotal,
    shipping,
    totalPrice,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    isInCart,
  }), [items, loading, totalItems, subtotal, shipping, totalPrice, addToCart, updateQuantity, removeFromCart, clearCart, isInCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

CartProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

export default CartContext;
