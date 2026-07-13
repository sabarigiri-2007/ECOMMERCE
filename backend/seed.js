require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');
const Category = require('./src/models/Category');
const Product = require('./src/models/Product');
const Cart = require('./src/models/Cart');
const Order = require('./src/models/Order');

// Mock data structures
const mockCategories = [
  { name: 'Electronics', slug: 'electronics', image: 'https://picsum.photos/seed/cat-electronics/300/200', description: 'Smartphones, laptops, TVs and more' },
  { name: 'Fashion', slug: 'fashion', image: 'https://picsum.photos/seed/cat-fashion/300/200', description: 'Clothing, shoes, and accessories' },
  { name: 'Home & Furniture', slug: 'home-furniture', image: 'https://picsum.photos/seed/cat-home/300/200', description: 'Sofas, beds, and decor' },
  { name: 'Appliances', slug: 'appliances', image: 'https://picsum.photos/seed/cat-appliances/300/200', description: 'Refrigerators, washing machines and more' },
  { name: 'Books', slug: 'books', image: 'https://picsum.photos/seed/cat-books/300/200', description: 'Fiction, non-fiction, textbooks and more' },
  { name: 'Sports & Outdoors', slug: 'sports', image: 'https://picsum.photos/seed/cat-sports/300/200', description: 'Fitness gear, cycles, and outdoor equipment' },
  { name: 'Beauty & Health', slug: 'beauty-health', image: 'https://picsum.photos/seed/cat-beauty/300/200', description: 'Skincare, haircare, and wellness' },
  { name: 'Toys & Games', slug: 'toys-games', image: 'https://picsum.photos/seed/cat-toys/300/200', description: 'Educational toys, board games, and more' }
];

const mockProductsData = [
  {
    id: 'prod-1',
    name: 'Samsung Galaxy S24 Ultra 5G',
    slug: 'samsung-galaxy-s24-ultra',
    description: 'Experience the next level of AI-powered performance with the Galaxy S24 Ultra. Featuring a 200MP camera, built-in S Pen, and titanium frame for ultimate durability.',
    brand: 'Samsung',
    category: 'Electronics',
    categoryId: 'cat-1',
    price: 89999,
    originalPrice: 109999,
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&h=600&fit=crop&auto=format'
    ],
    variants: [
      { label: 'Storage', value: '256GB', price: 89999, stock: 15 },
      { label: 'Storage', value: '512GB', price: 109999, stock: 8 },
      { label: 'Storage', value: '1TB', price: 129999, stock: 3 }
    ],
    rating: 4.6,
    reviewCount: 3,
    reviews: [
      { userId: 'u1', userName: 'Rahul Sharma', userAvatar: 'https://picsum.photos/seed/ua1/40/40', rating: 5, comment: 'Absolutely stunning phone! The camera quality is unreal and the S Pen is super handy.', date: '2024-03-15', helpful: 124 },
      { userId: 'u2', userName: 'Priya Patel', userAvatar: 'https://picsum.photos/seed/ua2/40/40', rating: 4, comment: 'Great device but the price is a bit steep. Battery life could be better.', date: '2024-03-10', helpful: 87 },
      { userId: 'u3', userName: 'Arun Kumar', userAvatar: 'https://picsum.photos/seed/ua3/40/40', rating: 5, comment: 'Best Android phone in the market right now. The titanium build feels premium.', date: '2024-03-05', helpful: 63 }
    ],
    stock: 26,
    isFeatured: true,
    sellerId: 'seller-user-1',
    sellerName: 'TechZone Official',
    tags: ['smartphone', '5G', 'flagship', 'samsung']
  },
  {
    id: 'prod-2',
    name: 'Apple MacBook Air M3 13"',
    slug: 'apple-macbook-air-m3',
    description: 'The all-new MacBook Air with M3 chip delivers extraordinary performance and up to 18 hours of battery life in an incredibly thin and light design.',
    brand: 'Apple',
    category: 'Electronics',
    categoryId: 'cat-1',
    price: 114900,
    originalPrice: 119900,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&h=600&fit=crop&auto=format'
    ],
    variants: [
      { label: 'RAM', value: '8GB / 256GB', price: 114900, stock: 10 },
      { label: 'RAM', value: '16GB / 512GB', price: 144900, stock: 6 }
    ],
    rating: 4.8,
    reviewCount: 2,
    reviews: [
      { userId: 'u4', userName: 'Sneha Reddy', userAvatar: 'https://picsum.photos/seed/ua4/40/40', rating: 5, comment: 'Incredibly fast and the battery lasts all day. Best laptop I have ever owned.', date: '2024-02-20', helpful: 210 },
      { userId: 'u5', userName: 'Vikram Singh', userAvatar: 'https://picsum.photos/seed/ua5/40/40', rating: 5, comment: 'The M3 chip is a beast. Handles everything from video editing to coding effortlessly.', date: '2024-02-15', helpful: 145 }
    ],
    stock: 16,
    isFeatured: true,
    sellerId: 'seller-user-1',
    sellerName: 'TechZone Official',
    tags: ['laptop', 'apple', 'macbook', 'm3']
  },
  {
    id: 'prod-3',
    name: 'Sony WH-1000XM5 Headphones',
    slug: 'sony-wh-1000xm5',
    description: 'Industry-leading noise cancellation with exceptional sound quality. 30-hour battery life and ultra-comfortable over-ear design.',
    brand: 'Sony',
    category: 'Electronics',
    categoryId: 'cat-1',
    price: 24990,
    originalPrice: 34990,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=600&fit=crop&auto=format'
    ],
    variants: [
      { label: 'Color', value: 'Midnight Black', price: 24990, stock: 20 },
      { label: 'Color', value: 'Platinum Silver', price: 24990, stock: 12 }
    ],
    rating: 4.7,
    reviewCount: 1,
    reviews: [
      { userId: 'u6', userName: 'Amit Joshi', userAvatar: 'https://picsum.photos/seed/ua6/40/40', rating: 5, comment: 'Best noise cancelling headphones I\'ve ever used. Worth every rupee!', date: '2024-01-28', helpful: 340 }
    ],
    stock: 32,
    isFeatured: true,
    sellerId: 'seller-user-1',
    sellerName: 'TechZone Official',
    tags: ['headphones', 'noise-cancelling', 'sony', 'wireless']
  },
  {
    id: 'prod-4',
    name: 'Nike Air Max 270',
    slug: 'nike-air-max-270',
    description: 'Nike Air Max 270 features the brand\'s first-ever heel Air unit, offering exceptional cushioning and a sleek, modern silhouette.',
    brand: 'Nike',
    category: 'Fashion',
    categoryId: 'cat-2',
    price: 8495,
    originalPrice: 12995,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&h=600&fit=crop&auto=format'
    ],
    variants: [
      { label: 'Size', value: 'UK 7', price: 8495, stock: 5 },
      { label: 'Size', value: 'UK 8', price: 8495, stock: 8 },
      { label: 'Size', value: 'UK 9', price: 8495, stock: 4 },
      { label: 'Size', value: 'UK 10', price: 8495, stock: 2 }
    ],
    rating: 4.3,
    reviewCount: 1,
    reviews: [
      { userId: 'u7', userName: 'Kiran Mehta', userAvatar: 'https://picsum.photos/seed/ua7/40/40', rating: 4, comment: 'Very comfortable for daily wear. Looks great too!', date: '2024-03-01', helpful: 56 }
    ],
    stock: 19,
    isFeatured: false,
    sellerId: 'seller-user-1',
    sellerName: 'TechZone Official',
    tags: ['shoes', 'nike', 'running', 'sports']
  },
  {
    id: 'prod-5',
    name: 'Instant Pot Duo 7-in-1',
    slug: 'instant-pot-duo-7in1',
    description: 'The #1 selling multi-cooker worldwide. Replaces 7 kitchen appliances: pressure cooker, slow cooker, rice cooker, steamer, sauté pan, yogurt maker, and warmer.',
    brand: 'Instant Pot',
    category: 'Appliances',
    categoryId: 'cat-4',
    price: 6999,
    originalPrice: 9999,
    images: [
      'https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=600&fit=crop&auto=format'
    ],
    variants: [
      { label: 'Size', value: '3 Litre', price: 5999, stock: 18 },
      { label: 'Size', value: '5.7 Litre', price: 6999, stock: 11 },
      { label: 'Size', value: '7.6 Litre', price: 8999, stock: 6 }
    ],
    rating: 4.5,
    reviewCount: 1,
    reviews: [
      { userId: 'u8', userName: 'Geeta Nair', userAvatar: 'https://picsum.photos/seed/ua8/40/40', rating: 5, comment: 'Game changer for Indian cooking! Makes dal and rice perfectly every time.', date: '2024-02-10', helpful: 289 }
    ],
    stock: 35,
    isFeatured: true,
    sellerId: 'seller-user-1',
    sellerName: 'TechZone Official',
    tags: ['appliance', 'cooking', 'pressure-cooker']
  }
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('🌱 Connected to database for seeding...');

    await User.deleteMany({});
    await Category.deleteMany({});
    
    // Clear product collection and drop all indexes to prevent duplicate index collisions (like sku_1)
    await Product.deleteMany({});
    try {
      await Product.collection.dropIndexes();
    } catch (_) {
      // Ignore if index drop fails because collection didn't exist/already clean
    }
    
    await Cart.deleteMany({});
    await Order.deleteMany({});

    // Seed Users
    const customer = await User.create({
      name: 'Rahul Sharma',
      email: 'rahul.sharma@example.com',
      password: 'password123',
      phone: '+91 98765 43210',
      role: 'customer',
      addresses: [
        {
          name: 'Rahul Sharma',
          phone: '+91 98765 43210',
          line1: 'Flat 4B, Sunrise Apartments',
          line2: 'MG Road, Koramangala',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560034',
          type: 'Home',
          isDefault: true
        }
      ]
    });

    const seller = await User.create({
      name: 'Vikram Mehta',
      email: 'vikram@techzone.in',
      password: 'password123',
      phone: '+91 87654 32109',
      role: 'seller',
      storeName: 'TechZone Official',
      storeDescription: 'Your one-stop shop for all things tech.',
      addresses: [
        {
          name: 'Vikram Mehta',
          phone: '+91 87654 32109',
          line1: '12, Electronics Complex, Nehru Place',
          line2: '',
          city: 'New Delhi',
          state: 'Delhi',
          pincode: '110019',
          type: 'Store',
          isDefault: true
        }
      ]
    });

    const admin = await User.create({
      name: 'Admin Boss',
      email: 'admin@ecommerce.com',
      password: 'adminpassword',
      role: 'admin'
    });

    console.log('✅ Users seeded successfully!');

    // Seed Categories
    await Category.insertMany(mockCategories);
    console.log('✅ Categories seeded successfully!');

    // Seed Products
    const productsToSeed = mockProductsData.map(p => {
      // Map seller user
      return {
        ...p,
        sellerId: seller._id.toString()
      };
    });
    await Product.insertMany(productsToSeed);
    console.log('✅ Products seeded successfully!');

    console.log('🌱 Database seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seed();
