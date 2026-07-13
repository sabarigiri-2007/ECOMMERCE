/**
 * @typedef {Object} OrderItem
 * @property {string} productId
 * @property {string} name
 * @property {string} image
 * @property {string} variant
 * @property {number} price
 * @property {number} quantity
 */

/**
 * @typedef {'pending'|'confirmed'|'processing'|'shipped'|'delivered'|'cancelled'|'returned'} OrderStatus
 */

/**
 * @typedef {Object} Order
 * @property {string} id
 * @property {string} userId
 * @property {OrderItem[]} items
 * @property {Object} shippingAddress
 * @property {number} subtotal
 * @property {number} shipping
 * @property {number} discount
 * @property {number} total
 * @property {OrderStatus} status
 * @property {string} paymentMethod
 * @property {string} paymentStatus
 * @property {string} createdAt
 * @property {string} updatedAt
 * @property {string} expectedDelivery
 * @property {string} trackingId
 */

/** @type {Order[]} */
const mockOrders = [
  {
    id: 'ORD-2024-001',
    userId: 'user-1',
    items: [
      {
        productId: 'prod-3',
        name: 'Sony WH-1000XM5 Headphones',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop&auto=format',
        variant: 'Midnight Black',
        price: 24990,
        quantity: 1,
      },
    ],
    shippingAddress: {
      name: 'Rahul Sharma',
      phone: '+91 98765 43210',
      line1: 'Flat 4B, Sunrise Apartments',
      line2: 'MG Road, Koramangala',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560034',
    },
    subtotal: 24990,
    shipping: 0,
    discount: 0,
    total: 24990,
    status: 'delivered',
    paymentMethod: 'UPI',
    paymentStatus: 'paid',
    createdAt: '2024-03-10T10:30:00Z',
    updatedAt: '2024-03-15T14:00:00Z',
    expectedDelivery: '2024-03-15',
    trackingId: 'FKRT2024001123',
  },
  {
    id: 'ORD-2024-002',
    userId: 'user-1',
    items: [
      {
        productId: 'prod-6',
        name: 'Atomic Habits — James Clear',
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&h=600&fit=crop&auto=format',
        variant: 'Paperback',
        price: 399,
        quantity: 2,
      },
      {
        productId: 'prod-20',
        name: 'Himalaya Neem Face Wash',
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=600&fit=crop&auto=format',
        variant: '200ml',
        price: 149,
        quantity: 3,
      },
    ],
    shippingAddress: {
      name: 'Rahul Sharma',
      phone: '+91 98765 43210',
      line1: 'Flat 4B, Sunrise Apartments',
      line2: 'MG Road, Koramangala',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560034',
    },
    subtotal: 1245,
    shipping: 40,
    discount: 100,
    total: 1185,
    status: 'shipped',
    paymentMethod: 'Credit Card',
    paymentStatus: 'paid',
    createdAt: '2024-03-18T08:15:00Z',
    updatedAt: '2024-03-20T11:30:00Z',
    expectedDelivery: '2024-03-22',
    trackingId: 'FKRT2024002456',
  },
  {
    id: 'ORD-2024-003',
    userId: 'user-1',
    items: [
      {
        productId: 'prod-14',
        name: 'OnePlus 12 5G',
        image: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&h=600&fit=crop&auto=format',
        variant: '256GB / 12GB RAM',
        price: 64999,
        quantity: 1,
      },
    ],
    shippingAddress: {
      name: 'Rahul Sharma',
      phone: '+91 98765 43210',
      line1: 'WeWork Galaxy, 43 Residency Road',
      line2: '',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560025',
    },
    subtotal: 64999,
    shipping: 0,
    discount: 5000,
    total: 59999,
    status: 'processing',
    paymentMethod: 'EMI',
    paymentStatus: 'paid',
    createdAt: '2024-03-20T16:45:00Z',
    updatedAt: '2024-03-20T17:00:00Z',
    expectedDelivery: '2024-03-25',
    trackingId: 'FKRT2024003789',
  },
  {
    id: 'ORD-2024-004',
    userId: 'user-1',
    items: [
      {
        productId: 'prod-8',
        name: "Levi's 511 Slim Fit Jeans",
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop&auto=format',
        variant: '32x32',
        price: 1799,
        quantity: 2,
      },
      {
        productId: 'prod-4',
        name: 'Nike Air Max 270',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop&auto=format',
        variant: 'UK 9',
        price: 8495,
        quantity: 1,
      },
    ],
    shippingAddress: {
      name: 'Rahul Sharma',
      phone: '+91 98765 43210',
      line1: 'Flat 4B, Sunrise Apartments',
      line2: 'MG Road, Koramangala',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560034',
    },
    subtotal: 12093,
    shipping: 0,
    discount: 500,
    total: 11593,
    status: 'cancelled',
    paymentMethod: 'Debit Card',
    paymentStatus: 'refunded',
    createdAt: '2024-03-05T12:00:00Z',
    updatedAt: '2024-03-06T09:00:00Z',
    expectedDelivery: '2024-03-12',
    trackingId: 'FKRT2024004012',
  },
  {
    id: 'ORD-2024-005',
    userId: 'user-1',
    items: [
      {
        productId: 'prod-5',
        name: 'Instant Pot Duo 7-in-1',
        image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&h=600&fit=crop&auto=format',
        variant: '5.7 Litre',
        price: 6999,
        quantity: 1,
      },
    ],
    shippingAddress: {
      name: 'Rahul Sharma',
      phone: '+91 98765 43210',
      line1: 'Flat 4B, Sunrise Apartments',
      line2: 'MG Road, Koramangala',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560034',
    },
    subtotal: 6999,
    shipping: 0,
    discount: 0,
    total: 6999,
    status: 'confirmed',
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'pending',
    createdAt: '2024-03-21T09:30:00Z',
    updatedAt: '2024-03-21T09:35:00Z',
    expectedDelivery: '2024-03-26',
    trackingId: 'FKRT2024005345',
  },
];

export default mockOrders;
