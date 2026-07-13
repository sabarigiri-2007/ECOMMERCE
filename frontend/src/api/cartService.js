// Cart Service — persists to localStorage in mock mode
import axiosInstance from './axiosInstance';

const USE_MOCK = false;
const CART_KEY = 'fk_cart';
const delay = (ms = 200) => new Promise((res) => setTimeout(res, ms));

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

/**
 * Get all cart items
 * @returns {Promise<CartItem[]>}
 */
export async function getCart() {
  if (USE_MOCK) {
    await delay();
    return readCart();
  }
  const response = await axiosInstance.get('/cart');
  return response.data;
}

/**
 * Add item to cart
 * @param {{ productId: string, name: string, image: string, price: number, variant?: string, sellerId: string, sellerName: string }} item
 */
export async function addToCart(item) {
  if (USE_MOCK) {
    await delay();
    const cart = readCart();
    const existing = cart.find(
      (c) => c.productId === item.productId && c.variant === item.variant
    );
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...item, id: 'ci-' + Date.now(), quantity: 1 });
    }
    saveCart(cart);
    return cart;
  }
  const response = await axiosInstance.post('/cart', item);
  return response.data;
}

/**
 * Update cart item quantity
 * @param {string} cartItemId
 * @param {number} quantity
 */
export async function updateCartItem(cartItemId, quantity) {
  if (USE_MOCK) {
    await delay();
    const cart = readCart();
    const item = cart.find((c) => c.id === cartItemId);
    if (item) item.quantity = quantity;
    const updated = cart.filter((c) => c.quantity > 0);
    saveCart(updated);
    return updated;
  }
  const response = await axiosInstance.put(`/cart/${cartItemId}`, { quantity });
  return response.data;
}

/**
 * Remove item from cart
 * @param {string} cartItemId
 */
export async function removeFromCart(cartItemId) {
  if (USE_MOCK) {
    await delay();
    const cart = readCart().filter((c) => c.id !== cartItemId);
    saveCart(cart);
    return cart;
  }
  const response = await axiosInstance.delete(`/cart/${cartItemId}`);
  return response.data;
}

/**
 * Clear entire cart
 */
export async function clearCart() {
  if (USE_MOCK) {
    await delay();
    saveCart([]);
    return [];
  }
  const response = await axiosInstance.delete('/cart');
  return response.data;
}
