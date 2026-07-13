/**
 * @typedef {Object} Category
 * @property {string} id
 * @property {string} name
 * @property {string} slug
 * @property {string} image
 * @property {string} description
 */

/** @type {Category[]} */
const mockCategories = [
  {
    id: 'cat-1',
    name: 'Electronics',
    slug: 'electronics',
    image: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=300&h=200&fit=crop&auto=format',
    description: 'Smartphones, laptops, TVs and more',
  },
  {
    id: 'cat-2',
    name: 'Fashion',
    slug: 'fashion',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=200&fit=crop&auto=format',
    description: 'Clothing, shoes, and accessories',
  },
  {
    id: 'cat-3',
    name: 'Home & Furniture',
    slug: 'home-furniture',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&h=200&fit=crop&auto=format',
    description: 'Sofas, beds, and decor',
  },
  {
    id: 'cat-4',
    name: 'Appliances',
    slug: 'appliances',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&h=200&fit=crop&auto=format',
    description: 'Refrigerators, washing machines and more',
  },
  {
    id: 'cat-5',
    name: 'Books',
    slug: 'books',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=300&h=200&fit=crop&auto=format',
    description: 'Fiction, non-fiction, textbooks and more',
  },
  {
    id: 'cat-6',
    name: 'Sports & Outdoors',
    slug: 'sports',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300&h=200&fit=crop&auto=format',
    description: 'Fitness gear, cycles, and outdoor equipment',
  },
  {
    id: 'cat-7',
    name: 'Beauty & Health',
    slug: 'beauty-health',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=200&fit=crop&auto=format',
    description: 'Skincare, haircare, and wellness',
  },
  {
    id: 'cat-8',
    name: 'Toys & Games',
    slug: 'toys-games',
    image: 'https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=300&h=200&fit=crop&auto=format',
    description: 'Educational toys, board games, and more',
  },
];

export default mockCategories;
