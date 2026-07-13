// Order Service
import axiosInstance from './axiosInstance';
import mockOrders from '../data/mockOrders';
import { clearCart } from './cartService';

const USE_MOCK = false;
const ORDERS_KEY = 'fk_orders';
const delay = (ms = 500) => new Promise((res) => setTimeout(res, ms));

function readOrders() {
  try {
    const stored = JSON.parse(localStorage.getItem(ORDERS_KEY) || 'null');
    return stored || mockOrders;
  } catch {
    return mockOrders;
  }
}

/**
 * Get all orders for the logged-in user
 */
export async function getOrders() {
  if (USE_MOCK) {
    await delay();
    return readOrders();
  }
  const response = await axiosInstance.get('/orders');
  return response.data;
}

/**
 * Get a single order by ID
 * @param {string} orderId
 */
export async function getOrderById(orderId) {
  if (USE_MOCK) {
    await delay();
    const order = readOrders().find((o) => o.id === orderId);
    if (!order) throw new Error('Order not found');
    return order;
  }
  const response = await axiosInstance.get(`/orders/${orderId}`);
  return response.data;
}

/**
 * Place a new order
 * @param {{ items: CartItem[], shippingAddress: Address, paymentMethod: string }} payload
 */
export async function placeOrder(payload) {
  if (USE_MOCK) {
    await delay(800);
    const orderId = 'ORD-' + new Date().getFullYear() + '-' + String(Date.now()).slice(-4);
    const subtotal = payload.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newOrder = {
      id: orderId,
      userId: 'user-1',
      items: payload.items,
      shippingAddress: payload.shippingAddress,
      subtotal,
      shipping: subtotal >= 500 ? 0 : 40,
      discount: 0,
      total: subtotal + (subtotal >= 500 ? 0 : 40),
      status: 'confirmed',
      paymentMethod: payload.paymentMethod,
      paymentStatus: payload.paymentMethod === 'Cash on Delivery' ? 'pending' : 'paid',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      expectedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      trackingId: 'FKRT' + Date.now(),
    };
    const allOrders = [newOrder, ...readOrders()];
    localStorage.setItem(ORDERS_KEY, JSON.stringify(allOrders));
    await clearCart();
    return newOrder;
  }
  const response = await axiosInstance.post('/orders', payload);
  return response.data;
}
