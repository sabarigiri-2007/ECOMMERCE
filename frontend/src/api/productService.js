// Product Service
// Wraps all product-related API calls. In mock mode, returns local data.
// To switch to real backend: remove USE_MOCK flag and let axios calls through.

import axiosInstance from './axiosInstance';
import mockProducts from '../data/mockProducts';
import mockCategories from '../data/mockCategories';

const USE_MOCK = false;

const delay = (ms = 400) => new Promise((res) => setTimeout(res, ms));

/**
 * Get all products with optional filters
 * @param {{ category?: string, brand?: string, minPrice?: number, maxPrice?: number, rating?: number, sort?: string, page?: number, limit?: number, search?: string }} params
 */
export async function getProducts(params = {}) {
  if (USE_MOCK) {
    await delay();
    let results = [...mockProducts];

    if (params.search) {
      const q = params.search.toLowerCase();
      results = results.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q))
      );
    }
    if (params.category) {
      results = results.filter(
        (p) => p.categoryId === params.category || p.category.toLowerCase() === params.category.toLowerCase()
      );
    }
    if (params.brand) {
      results = results.filter((p) => p.brand.toLowerCase() === params.brand.toLowerCase());
    }
    if (params.minPrice !== undefined) {
      results = results.filter((p) => p.price >= params.minPrice);
    }
    if (params.maxPrice !== undefined) {
      results = results.filter((p) => p.price <= params.maxPrice);
    }
    if (params.rating) {
      results = results.filter((p) => p.rating >= params.rating);
    }

    // Sorting
    if (params.sort === 'price-asc') results.sort((a, b) => a.price - b.price);
    else if (params.sort === 'price-desc') results.sort((a, b) => b.price - a.price);
    else if (params.sort === 'rating') results.sort((a, b) => b.rating - a.rating);
    else if (params.sort === 'discount') results.sort((a, b) => b.discount - a.discount);
    else if (params.sort === 'newest') results.sort((a, b) => b.id.localeCompare(a.id));

    // Pagination
    const page = params.page || 1;
    const limit = params.limit || 12;
    const total = results.length;
    const start = (page - 1) * limit;
    const paginatedResults = results.slice(start, start + limit);

    return {
      products: paginatedResults,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  const response = await axiosInstance.get('/products', { params });
  return response.data;
}

/**
 * Get a single product by ID or slug
 * @param {string} id
 */
export async function getProductById(id) {
  if (USE_MOCK) {
    await delay();
    const product = mockProducts.find((p) => p.id === id || p.slug === id);
    if (!product) throw new Error('Product not found');
    return product;
  }
  const response = await axiosInstance.get(`/products/${id}`);
  return response.data;
}

/**
 * Get featured products
 */
export async function getFeaturedProducts() {
  if (USE_MOCK) {
    await delay(200);
    return mockProducts.filter((p) => p.isFeatured).slice(0, 8);
  }
  const response = await axiosInstance.get('/products/featured');
  return response.data;
}

/**
 * Get all categories
 */
export async function getCategories() {
  if (USE_MOCK) {
    await delay(200);
    return mockCategories;
  }
  const response = await axiosInstance.get('/categories');
  return response.data;
}

/**
 * Get unique brands from all products
 */
export async function getBrands() {
  if (USE_MOCK) {
    await delay(100);
    return [...new Set(mockProducts.map((p) => p.brand))].sort();
  }
  const response = await axiosInstance.get('/products/brands');
  return response.data;
}

/**
 * Search products by query
 * @param {string} query
 */
export async function searchProducts(query) {
  return getProducts({ search: query });
}
