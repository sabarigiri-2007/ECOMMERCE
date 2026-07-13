/**
 * @typedef {Object} ProductVariant
 * @property {string} id
 * @property {string} label
 * @property {string} value
 * @property {number} price
 * @property {number} stock
 */

/**
 * @typedef {Object} Review
 * @property {string} id
 * @property {string} userId
 * @property {string} userName
 * @property {string} userAvatar
 * @property {number} rating
 * @property {string} comment
 * @property {string} date
 * @property {number} helpful
 */

/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} name
 * @property {string} slug
 * @property {string} description
 * @property {string} brand
 * @property {string} category
 * @property {string} categoryId
 * @property {number} price
 * @property {number} originalPrice
 * @property {number} discount
 * @property {string[]} images
 * @property {ProductVariant[]} variants
 * @property {number} rating
 * @property {number} reviewCount
 * @property {Review[]} reviews
 * @property {number} stock
 * @property {boolean} isFeatured
 * @property {string} sellerId
 * @property {string} sellerName
 * @property {string[]} tags
 */

/** @type {Product[]} */
const mockProducts = [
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
    discount: 18,
    images: [
      // Samsung Galaxy S24 Ultra — premium Android flagship smartphone
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v1-1', label: 'Storage', value: '256GB', price: 89999, stock: 15 },
      { id: 'v1-2', label: 'Storage', value: '512GB', price: 109999, stock: 8 },
      { id: 'v1-3', label: 'Storage', value: '1TB', price: 129999, stock: 3 },
    ],
    rating: 4.6,
    reviewCount: 2847,
    reviews: [
      { id: 'r1-1', userId: 'u1', userName: 'Rahul Sharma', userAvatar: 'https://picsum.photos/seed/ua1/40/40', rating: 5, comment: 'Absolutely stunning phone! The camera quality is unreal and the S Pen is super handy.', date: '2024-03-15', helpful: 124 },
      { id: 'r1-2', userId: 'u2', userName: 'Priya Patel', userAvatar: 'https://picsum.photos/seed/ua2/40/40', rating: 4, comment: 'Great device but the price is a bit steep. Battery life could be better.', date: '2024-03-10', helpful: 87 },
      { id: 'r1-3', userId: 'u3', userName: 'Arun Kumar', userAvatar: 'https://picsum.photos/seed/ua3/40/40', rating: 5, comment: 'Best Android phone in the market right now. The titanium build feels premium.', date: '2024-03-05', helpful: 63 },
    ],
    stock: 26,
    isFeatured: true,
    sellerId: 'seller-1',
    sellerName: 'TechZone Official',
    tags: ['smartphone', '5G', 'flagship', 'samsung'],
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
    discount: 4,
    images: [
      // Apple MacBook Air M3 — thin silver aluminium laptop open on desk
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v2-1', label: 'RAM', value: '8GB / 256GB', price: 114900, stock: 10 },
      { id: 'v2-2', label: 'RAM', value: '16GB / 512GB', price: 144900, stock: 6 },
    ],
    rating: 4.8,
    reviewCount: 1523,
    reviews: [
      { id: 'r2-1', userId: 'u4', userName: 'Sneha Reddy', userAvatar: 'https://picsum.photos/seed/ua4/40/40', rating: 5, comment: 'Incredibly fast and the battery lasts all day. Best laptop I have ever owned.', date: '2024-02-20', helpful: 210 },
      { id: 'r2-2', userId: 'u5', userName: 'Vikram Singh', userAvatar: 'https://picsum.photos/seed/ua5/40/40', rating: 5, comment: 'The M3 chip is a beast. Handles everything from video editing to coding effortlessly.', date: '2024-02-15', helpful: 145 },
    ],
    stock: 16,
    isFeatured: true,
    sellerId: 'seller-2',
    sellerName: 'Apple Store India',
    tags: ['laptop', 'apple', 'macbook', 'm3'],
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
    discount: 29,
    images: [
      // Sony WH-1000XM5 — premium over-ear noise-cancelling wireless headphones
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v3-1', label: 'Color', value: 'Midnight Black', price: 24990, stock: 20 },
      { id: 'v3-2', label: 'Color', value: 'Platinum Silver', price: 24990, stock: 12 },
    ],
    rating: 4.7,
    reviewCount: 3201,
    reviews: [
      { id: 'r3-1', userId: 'u6', userName: 'Amit Joshi', userAvatar: 'https://picsum.photos/seed/ua6/40/40', rating: 5, comment: 'Best noise cancelling headphones I\'ve ever used. Worth every rupee!', date: '2024-01-28', helpful: 340 },
    ],
    stock: 32,
    isFeatured: true,
    sellerId: 'seller-1',
    sellerName: 'TechZone Official',
    tags: ['headphones', 'noise-cancelling', 'sony', 'wireless'],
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
    discount: 35,
    images: [
      // Nike Air Max 270 — lifestyle sneaker with large heel Air bubble
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v4-1', label: 'Size', value: 'UK 7', price: 8495, stock: 5 },
      { id: 'v4-2', label: 'Size', value: 'UK 8', price: 8495, stock: 8 },
      { id: 'v4-3', label: 'Size', value: 'UK 9', price: 8495, stock: 4 },
      { id: 'v4-4', label: 'Size', value: 'UK 10', price: 8495, stock: 2 },
    ],
    rating: 4.3,
    reviewCount: 892,
    reviews: [
      { id: 'r4-1', userId: 'u7', userName: 'Kiran Mehta', userAvatar: 'https://picsum.photos/seed/ua7/40/40', rating: 4, comment: 'Very comfortable for daily wear. Looks great too!', date: '2024-03-01', helpful: 56 },
    ],
    stock: 19,
    isFeatured: false,
    sellerId: 'seller-3',
    sellerName: 'Sports World',
    tags: ['shoes', 'nike', 'running', 'sports'],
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
    discount: 30,
    images: [
      // Instant Pot Duo — electric pressure multi-cooker stainless steel
      'https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v5-1', label: 'Size', value: '3 Litre', price: 5999, stock: 18 },
      { id: 'v5-2', label: 'Size', value: '5.7 Litre', price: 6999, stock: 11 },
      { id: 'v5-3', label: 'Size', value: '7.6 Litre', price: 8999, stock: 6 },
    ],
    rating: 4.5,
    reviewCount: 4120,
    reviews: [
      { id: 'r5-1', userId: 'u8', userName: 'Geeta Nair', userAvatar: 'https://picsum.photos/seed/ua8/40/40', rating: 5, comment: 'Game changer for Indian cooking! Makes dal and rice perfectly every time.', date: '2024-02-10', helpful: 289 },
    ],
    stock: 35,
    isFeatured: true,
    sellerId: 'seller-4',
    sellerName: 'Kitchen Essentials',
    tags: ['appliance', 'cooking', 'pressure-cooker'],
  },
  {
    id: 'prod-6',
    name: 'Atomic Habits — James Clear',
    slug: 'atomic-habits-james-clear',
    description: 'The #1 New York Times bestseller. A proven framework for improving every day. James Clear distills the most fundamental information about habit formation.',
    brand: 'Penguin Random House',
    category: 'Books',
    categoryId: 'cat-5',
    price: 399,
    originalPrice: 699,
    discount: 43,
    images: [
      // Atomic Habits — self-help book, paperback / open book on table
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v6-1', label: 'Format', value: 'Paperback', price: 399, stock: 50 },
      { id: 'v6-2', label: 'Format', value: 'Hardcover', price: 799, stock: 20 },
    ],
    rating: 4.9,
    reviewCount: 18240,
    reviews: [
      { id: 'r6-1', userId: 'u9', userName: 'Divya Menon', userAvatar: 'https://picsum.photos/seed/ua9/40/40', rating: 5, comment: 'Life-changing book. Every page has something practical and actionable.', date: '2024-03-12', helpful: 1240 },
    ],
    stock: 70,
    isFeatured: true,
    sellerId: 'seller-5',
    sellerName: 'Books & Beyond',
    tags: ['book', 'self-help', 'habits', 'bestseller'],
  },
  {
    id: 'prod-7',
    name: 'Fitbit Charge 6 Fitness Tracker',
    slug: 'fitbit-charge-6',
    description: 'Track heart rate, sleep, stress, and more with built-in GPS. Works with Android and iOS. Up to 7 days battery life.',
    brand: 'Fitbit',
    category: 'Electronics',
    categoryId: 'cat-1',
    price: 13999,
    originalPrice: 17999,
    discount: 22,
    images: [
      // Fitbit Charge 6 — slim fitness band / smart wearable health tracker on wrist
      'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1523475496153-3e6e7caa5f46?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v7-1', label: 'Color', value: 'Obsidian', price: 13999, stock: 14 },
      { id: 'v7-2', label: 'Color', value: 'Porcelain', price: 13999, stock: 9 },
      { id: 'v7-3', label: 'Color', value: 'Coral', price: 13999, stock: 6 },
    ],
    rating: 4.2,
    reviewCount: 1876,
    reviews: [
      { id: 'r7-1', userId: 'u10', userName: 'Ravi Teja', userAvatar: 'https://picsum.photos/seed/ua10/40/40', rating: 4, comment: 'Very accurate step and heart rate tracking. App interface is intuitive.', date: '2024-02-28', helpful: 98 },
    ],
    stock: 29,
    isFeatured: false,
    sellerId: 'seller-1',
    sellerName: 'TechZone Official',
    tags: ['fitness', 'tracker', 'wearable', 'health'],
  },
  {
    id: 'prod-8',
    name: 'Levi\'s 511 Slim Fit Jeans',
    slug: 'levis-511-slim-jeans',
    description: 'Levi\'s 511 slim fit jeans sit below the waist and are slim through the thigh, knee and leg opening. Made with flexible fabric for all-day comfort.',
    brand: 'Levi\'s',
    category: 'Fashion',
    categoryId: 'cat-2',
    price: 1799,
    originalPrice: 3299,
    discount: 45,
    images: [
      // Levi's 511 — slim-fit indigo denim jeans folded / laid flat
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v8-1', label: 'Size', value: '30x30', price: 1799, stock: 10 },
      { id: 'v8-2', label: 'Size', value: '32x32', price: 1799, stock: 8 },
      { id: 'v8-3', label: 'Size', value: '34x30', price: 1799, stock: 6 },
      { id: 'v8-4', label: 'Size', value: '36x30', price: 1799, stock: 4 },
    ],
    rating: 4.4,
    reviewCount: 6230,
    reviews: [
      { id: 'r8-1', userId: 'u11', userName: 'Suresh Babu', userAvatar: 'https://picsum.photos/seed/ua11/40/40', rating: 4, comment: 'Perfect fit and great quality denim. Highly recommend!', date: '2024-01-20', helpful: 187 },
    ],
    stock: 28,
    isFeatured: false,
    sellerId: 'seller-6',
    sellerName: 'Fashion Hub',
    tags: ['jeans', 'denim', 'levis', 'fashion'],
  },
  {
    id: 'prod-9',
    name: 'Dyson V15 Detect Vacuum',
    slug: 'dyson-v15-detect',
    description: 'Dyson V15 Detect uses laser dust detection and piezo sensor to show the size and count of particles being detected on the LCD screen.',
    brand: 'Dyson',
    category: 'Appliances',
    categoryId: 'cat-4',
    price: 52900,
    originalPrice: 64900,
    discount: 18,
    images: [
      // Dyson V15 Detect — cordless stick vacuum cleaner with laser head
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v9-1', label: 'Type', value: 'Standard', price: 52900, stock: 7 },
    ],
    rating: 4.6,
    reviewCount: 982,
    reviews: [
      { id: 'r9-1', userId: 'u12', userName: 'Ananya Krishnan', userAvatar: 'https://picsum.photos/seed/ua12/40/40', rating: 5, comment: 'Absolutely the best vacuum cleaner I\'ve used. The laser detection is amazing.', date: '2024-03-08', helpful: 143 },
    ],
    stock: 7,
    isFeatured: true,
    sellerId: 'seller-4',
    sellerName: 'Kitchen Essentials',
    tags: ['vacuum', 'dyson', 'home', 'cleaning'],
  },
  {
    id: 'prod-10',
    name: 'IKEA BEKANT Sit/Stand Desk',
    slug: 'ikea-bekant-sitstand',
    description: 'Adjustable sit/stand desk that lets you easily alternate between sitting and standing throughout the day, improving comfort and productivity.',
    brand: 'IKEA',
    category: 'Home & Furniture',
    categoryId: 'cat-3',
    price: 28999,
    originalPrice: 34999,
    discount: 17,
    images: [
      // IKEA BEKANT — height-adjustable sit/stand office desk with clean workspace
      'https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v10-1', label: 'Color', value: 'White', price: 28999, stock: 4 },
      { id: 'v10-2', label: 'Color', value: 'Black', price: 28999, stock: 3 },
    ],
    rating: 4.1,
    reviewCount: 534,
    reviews: [
      { id: 'r10-1', userId: 'u13', userName: 'Pooja Iyer', userAvatar: 'https://picsum.photos/seed/ua13/40/40', rating: 4, comment: 'Very sturdy and smooth height adjustment. Perfect for WFH setup!', date: '2024-02-05', helpful: 76 },
    ],
    stock: 7,
    isFeatured: false,
    sellerId: 'seller-7',
    sellerName: 'Home Décor Pro',
    tags: ['desk', 'furniture', 'office', 'ergonomic'],
  },
  {
    id: 'prod-11',
    name: 'Whey Protein Gold Standard 5lb',
    slug: 'whey-protein-gold-standard',
    description: 'Optimum Nutrition Gold Standard 100% Whey Protein, 24g of protein per serving, with 5.5g of BCAAs to help build and maintain muscle.',
    brand: 'Optimum Nutrition',
    category: 'Sports & Outdoors',
    categoryId: 'cat-6',
    price: 4299,
    originalPrice: 6499,
    discount: 34,
    images: [
      // Whey Protein Gold Standard — gym supplement powder tub / fitness nutrition
      'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v11-1', label: 'Flavor', value: 'Double Rich Chocolate', price: 4299, stock: 25 },
      { id: 'v11-2', label: 'Flavor', value: 'Vanilla Ice Cream', price: 4299, stock: 18 },
      { id: 'v11-3', label: 'Flavor', value: 'Strawberry', price: 4299, stock: 12 },
    ],
    rating: 4.5,
    reviewCount: 8921,
    reviews: [
      { id: 'r11-1', userId: 'u14', userName: 'Rohit Verma', userAvatar: 'https://picsum.photos/seed/ua14/40/40', rating: 5, comment: 'Best tasting protein powder out there. Mixes perfectly with no clumps.', date: '2024-03-14', helpful: 456 },
    ],
    stock: 55,
    isFeatured: false,
    sellerId: 'seller-8',
    sellerName: 'FitLife Store',
    tags: ['protein', 'fitness', 'supplement', 'gym'],
  },
  {
    id: 'prod-12',
    name: 'L\'Oreal Revitalift Serum',
    slug: 'loreal-revitalift-serum',
    description: 'Pure 1.5% Pure Hyaluronic Acid Serum with micro and macro hyaluronic acid molecules. Plumps and visibly reduces wrinkles in 1 week.',
    brand: "L'Oreal",
    category: 'Beauty & Health',
    categoryId: 'cat-7',
    price: 649,
    originalPrice: 999,
    discount: 35,
    images: [
      // L'Oreal Revitalift — hyaluronic acid face serum dropper bottle / skincare flatlay
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v12-1', label: 'Size', value: '30ml', price: 649, stock: 40 },
    ],
    rating: 4.3,
    reviewCount: 12400,
    reviews: [
      { id: 'r12-1', userId: 'u15', userName: 'Neha Gupta', userAvatar: 'https://picsum.photos/seed/ua15/40/40', rating: 4, comment: 'Skin feels so hydrated after using this! Definitely repurchasing.', date: '2024-03-02', helpful: 324 },
    ],
    stock: 40,
    isFeatured: false,
    sellerId: 'seller-9',
    sellerName: 'Beauty Secrets',
    tags: ['skincare', 'serum', 'loreal', 'beauty'],
  },
  {
    id: 'prod-13',
    name: 'LEGO Technic Ferrari Daytona SP3',
    slug: 'lego-technic-ferrari-sp3',
    description: 'Stunning 1:8 scale replica of the Ferrari Daytona SP3. Over 3,700 pieces with working V12 engine and aerodynamic features.',
    brand: 'LEGO',
    category: 'Toys & Games',
    categoryId: 'cat-8',
    price: 32999,
    originalPrice: 39999,
    discount: 18,
    images: [
      // LEGO Technic Ferrari — colorful LEGO bricks / model car build
      'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v13-1', label: 'Set', value: '3749 Pieces', price: 32999, stock: 8 },
    ],
    rating: 4.9,
    reviewCount: 743,
    reviews: [
      { id: 'r13-1', userId: 'u16', userName: 'Arjun Das', userAvatar: 'https://picsum.photos/seed/ua16/40/40', rating: 5, comment: 'Most satisfying build I\'ve ever done. Takes about 15 hours but totally worth it!', date: '2024-01-15', helpful: 98 },
    ],
    stock: 8,
    isFeatured: true,
    sellerId: 'seller-10',
    sellerName: 'ToyWorld',
    tags: ['lego', 'toys', 'ferrari', 'adult', 'collectible'],
  },
  {
    id: 'prod-14',
    name: 'OnePlus 12 5G',
    slug: 'oneplus-12-5g',
    description: 'The OnePlus 12 redefines flagship performance with Snapdragon 8 Gen 3, Hasselblad cameras, and 100W SUPERVOOC fast charging.',
    brand: 'OnePlus',
    category: 'Electronics',
    categoryId: 'cat-1',
    price: 64999,
    originalPrice: 69999,
    discount: 7,
    images: [
      // OnePlus 12 — Android flagship with Hasselblad camera system
      'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v14-1', label: 'Storage', value: '256GB / 12GB RAM', price: 64999, stock: 22 },
      { id: 'v14-2', label: 'Storage', value: '512GB / 16GB RAM', price: 74999, stock: 11 },
    ],
    rating: 4.5,
    reviewCount: 3421,
    reviews: [
      { id: 'r14-1', userId: 'u17', userName: 'Sanjay Kapoor', userAvatar: 'https://picsum.photos/seed/ua17/40/40', rating: 5, comment: 'Blazing fast performance and the charging speed is insane! 100% in 25 minutes.', date: '2024-03-11', helpful: 267 },
    ],
    stock: 33,
    isFeatured: true,
    sellerId: 'seller-1',
    sellerName: 'TechZone Official',
    tags: ['smartphone', '5G', 'oneplus', 'flagship'],
  },
  {
    id: 'prod-15',
    name: 'Prestige Iris 750W Mixer Grinder',
    slug: 'prestige-iris-mixer-grinder',
    description: 'Powerful 750W motor with 3 stainless steel jars for wet grinding, dry grinding, and chutney. Anti-vibration technology for quiet operation.',
    brand: 'Prestige',
    category: 'Appliances',
    categoryId: 'cat-4',
    price: 2299,
    originalPrice: 3999,
    discount: 43,
    images: [
      // Prestige Iris Mixer Grinder — countertop kitchen blender / mixer
      'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v15-1', label: 'Color', value: 'White', price: 2299, stock: 30 },
      { id: 'v15-2', label: 'Color', value: 'Red', price: 2299, stock: 22 },
    ],
    rating: 4.3,
    reviewCount: 21500,
    reviews: [
      { id: 'r15-1', userId: 'u18', userName: 'Sunita Rao', userAvatar: 'https://picsum.photos/seed/ua18/40/40', rating: 4, comment: 'Excellent mixer at this price! Very powerful and easy to clean.', date: '2024-02-25', helpful: 823 },
    ],
    stock: 52,
    isFeatured: false,
    sellerId: 'seller-4',
    sellerName: 'Kitchen Essentials',
    tags: ['mixer', 'grinder', 'kitchen', 'prestige'],
  },
  {
    id: 'prod-16',
    name: 'Adidas Ultraboost 23 Running Shoes',
    slug: 'adidas-ultraboost-23',
    description: 'Experience ultimate comfort with the Ultraboost 23. BOOST midsole returns energy with every step, wrapped in a Primeknit+ upper for adaptive fit.',
    brand: 'Adidas',
    category: 'Sports & Outdoors',
    categoryId: 'cat-6',
    price: 11999,
    originalPrice: 15999,
    discount: 25,
    images: [
      // Adidas Ultraboost 23 — performance running shoe with BOOST foam midsole
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1562183241-840b8894a41e?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v16-1', label: 'Size', value: 'UK 7', price: 11999, stock: 6 },
      { id: 'v16-2', label: 'Size', value: 'UK 8', price: 11999, stock: 9 },
      { id: 'v16-3', label: 'Size', value: 'UK 9', price: 11999, stock: 5 },
      { id: 'v16-4', label: 'Size', value: 'UK 10', price: 11999, stock: 3 },
    ],
    rating: 4.6,
    reviewCount: 2130,
    reviews: [
      { id: 'r16-1', userId: 'u19', userName: 'Akash Tiwari', userAvatar: 'https://picsum.photos/seed/ua19/40/40', rating: 5, comment: 'These shoes feel like running on clouds! Perfect for long runs.', date: '2024-03-08', helpful: 189 },
    ],
    stock: 23,
    isFeatured: false,
    sellerId: 'seller-3',
    sellerName: 'Sports World',
    tags: ['shoes', 'adidas', 'running', 'sports'],
  },
  {
    id: 'prod-17',
    name: 'Bajaj Majesty 1000W Room Heater',
    slug: 'bajaj-majesty-room-heater',
    description: '1000W fan-forced room heater with 2 heat settings, overheat protection, and tip-over safety switch. Heats up to 150 sq ft in minutes.',
    brand: 'Bajaj',
    category: 'Appliances',
    categoryId: 'cat-4',
    price: 1299,
    originalPrice: 2199,
    discount: 41,
    images: [
      // Bajaj Majesty — compact fan-forced electric room heater / cozy warm room
      'https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v17-1', label: 'Wattage', value: '1000W', price: 1299, stock: 45 },
      { id: 'v17-2', label: 'Wattage', value: '2000W', price: 1999, stock: 30 },
    ],
    rating: 4.0,
    reviewCount: 5640,
    reviews: [
      { id: 'r17-1', userId: 'u20', userName: 'Mohan Lal', userAvatar: 'https://picsum.photos/seed/ua20/40/40', rating: 4, comment: 'Heats up the room very quickly. Compact size is a plus.', date: '2024-01-10', helpful: 234 },
    ],
    stock: 75,
    isFeatured: false,
    sellerId: 'seller-4',
    sellerName: 'Kitchen Essentials',
    tags: ['heater', 'bajaj', 'appliance', 'winter'],
  },
  {
    id: 'prod-18',
    name: 'Ikea KALLAX Shelf Unit',
    slug: 'ikea-kallax-shelf',
    description: 'KALLAX shelf unit works as a room divider or simply as a shelf. You can also use it as a sideboard with legs. Makes your belongings easy to reach.',
    brand: 'IKEA',
    category: 'Home & Furniture',
    categoryId: 'cat-3',
    price: 5999,
    originalPrice: 7499,
    discount: 20,
    images: [
      // IKEA KALLAX — modular cube shelving unit / living room storage
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v18-1', label: 'Color', value: 'White', price: 5999, stock: 15 },
      { id: 'v18-2', label: 'Color', value: 'Black-Brown', price: 5999, stock: 8 },
      { id: 'v18-3', label: 'Color', value: 'White Stained Oak', price: 6999, stock: 5 },
    ],
    rating: 4.4,
    reviewCount: 3200,
    reviews: [
      { id: 'r18-1', userId: 'u21', userName: 'Kavitha Sharma', userAvatar: 'https://picsum.photos/seed/ua21/40/40', rating: 5, comment: 'Super versatile shelf! Using it as a room divider and it looks amazing.', date: '2024-02-18', helpful: 167 },
    ],
    stock: 28,
    isFeatured: false,
    sellerId: 'seller-7',
    sellerName: 'Home Décor Pro',
    tags: ['shelf', 'storage', 'ikea', 'furniture'],
  },
  {
    id: 'prod-19',
    name: 'boAt Rockerz 450 Wireless Headphone',
    slug: 'boat-rockerz-450',
    description: 'Immerse in the world of sound with Rockerz 450. 15 hours playback, 40mm dynamic drivers, and super comfortable ear cushions.',
    brand: 'boAt',
    category: 'Electronics',
    categoryId: 'cat-1',
    price: 1199,
    originalPrice: 3990,
    discount: 70,
    images: [
      // boAt Rockerz 450 — over-ear wireless Bluetooth headphones budget
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v19-1', label: 'Color', value: 'Black', price: 1199, stock: 60 },
      { id: 'v19-2', label: 'Color', value: 'Blue', price: 1199, stock: 40 },
      { id: 'v19-3', label: 'Color', value: 'Red', price: 1199, stock: 35 },
    ],
    rating: 4.1,
    reviewCount: 45200,
    reviews: [
      { id: 'r19-1', userId: 'u22', userName: 'Deepak Yadav', userAvatar: 'https://picsum.photos/seed/ua22/40/40', rating: 4, comment: 'Great value for money! Sound quality is good for the price.', date: '2024-03-16', helpful: 1230 },
    ],
    stock: 135,
    isFeatured: false,
    sellerId: 'seller-1',
    sellerName: 'TechZone Official',
    tags: ['headphones', 'wireless', 'boat', 'budget'],
  },
  {
    id: 'prod-20',
    name: 'Himalaya Herbals Purifying Neem Face Wash',
    slug: 'himalaya-neem-face-wash',
    description: 'Himalaya\'s purifying neem face wash uses natural neem and turmeric to help combat acne-causing bacteria while keeping skin soft and clear.',
    brand: 'Himalaya',
    category: 'Beauty & Health',
    categoryId: 'cat-7',
    price: 149,
    originalPrice: 199,
    discount: 25,
    images: [
      // Himalaya Neem Face Wash — herbal green skincare cleanser bottle
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=600&fit=crop&auto=format',
    ],
    variants: [
      { id: 'v20-1', label: 'Size', value: '100ml', price: 99, stock: 100 },
      { id: 'v20-2', label: 'Size', value: '200ml', price: 149, stock: 80 },
    ],
    rating: 4.4,
    reviewCount: 89400,
    reviews: [
      { id: 'r20-1', userId: 'u23', userName: 'Swati Jain', userAvatar: 'https://picsum.photos/seed/ua23/40/40', rating: 4, comment: 'Best face wash for acne-prone skin! Been using for 2 years and love it.', date: '2024-03-13', helpful: 2340 },
    ],
    stock: 180,
    isFeatured: false,
    sellerId: 'seller-9',
    sellerName: 'Beauty Secrets',
    tags: ['facewash', 'himalaya', 'skincare', 'neem'],
  },
];

export default mockProducts;
