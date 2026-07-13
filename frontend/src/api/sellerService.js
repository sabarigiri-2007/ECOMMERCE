// Seller Service
import axiosInstance from './axiosInstance';
import mockProducts from '../data/mockProducts';

const USE_MOCK = false;
const SELLER_PRODUCTS_KEY = 'fk_seller_products';
const delay = (ms = 400) => new Promise((res) => setTimeout(res, ms));

function readSellerProducts(sellerId) {
  try {
    const stored = JSON.parse(localStorage.getItem(SELLER_PRODUCTS_KEY + '_' + sellerId) || 'null');
    return stored || mockProducts.filter((p) => p.sellerId === sellerId);
  } catch {
    return mockProducts.filter((p) => p.sellerId === sellerId);
  }
}

function saveSellerProducts(sellerId, products) {
  localStorage.setItem(SELLER_PRODUCTS_KEY + '_' + sellerId, JSON.stringify(products));
}

/**
 * Get all products belonging to the authenticated seller
 * @param {string} sellerId
 */
export async function getSellerProducts(sellerId = 'seller-1') {
  if (USE_MOCK) {
    await delay();
    return readSellerProducts(sellerId);
  }
  const response = await axiosInstance.get('/seller/products');
  return response.data;
}

/**
 * Add a new product
 * @param {Partial<Product>} productData
 */
export async function addProduct(productData) {
  if (USE_MOCK) {
    await delay(600);
    const sellerId = productData.sellerId || 'seller-user-1';
    const newProduct = {
      ...productData,
      id: 'prod-' + Date.now(),
      slug: productData.name.toLowerCase().replace(/\s+/g, '-'),
      images: productData.images?.length
        ? productData.images
        : [`https://picsum.photos/seed/newprod-${Date.now()}/600/600`],
      rating: 0,
      reviewCount: 0,
      reviews: [],
      isFeatured: false,
      createdAt: new Date().toISOString(),
    };
    const existing = readSellerProducts(sellerId);
    saveSellerProducts(sellerId, [newProduct, ...existing]);
    return newProduct;
  }
  const response = await axiosInstance.post('/seller/products', productData);
  return response.data;
}

/**
 * Update an existing product
 * @param {string} productId
 * @param {Partial<Product>} updates
 */
export async function updateProduct(productId, updates) {
  if (USE_MOCK) {
    await delay();
    const sellerId = updates.sellerId || 'seller-user-1';
    const products = readSellerProducts(sellerId);
    const idx = products.findIndex((p) => p.id === productId);
    if (idx === -1) throw new Error('Product not found');
    products[idx] = { ...products[idx], ...updates };
    saveSellerProducts(sellerId, products);
    return products[idx];
  }
  const response = await axiosInstance.put(`/seller/products/${productId}`, updates);
  return response.data;
}

/**
 * Delete a product
 * @param {string} productId
 * @param {string} sellerId
 */
export async function deleteProduct(productId, sellerId = 'seller-user-1') {
  if (USE_MOCK) {
    await delay();
    const products = readSellerProducts(sellerId).filter((p) => p.id !== productId);
    saveSellerProducts(sellerId, products);
    return { success: true };
  }
  const response = await axiosInstance.delete(`/seller/products/${productId}`);
  return response.data;
}
