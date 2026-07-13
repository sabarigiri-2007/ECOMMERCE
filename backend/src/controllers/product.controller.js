const Product = require('../models/Product');
const Category = require('../models/Category');

exports.getProducts = async (req, res, next) => {
  try {
    const { category, brand, minPrice, maxPrice, rating, sort, page = 1, limit = 12, search } = req.query;
    const query = {};

    if (search) {
      const regex = new RegExp(search, 'i');
      query.$or = [{ name: regex }, { brand: regex }, { tags: regex }];
    }

    if (category) {
      // Handles filtering by category slug/name or ID
      query.$or = [{ category: new RegExp(`^${category}$`, 'i') }, { categoryId: category }];
    }

    if (brand) {
      query.brand = new RegExp(`^${brand}$`, 'i');
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      query.price = {};
      if (minPrice !== undefined) query.price.$gte = Number(minPrice);
      if (maxPrice !== undefined) query.price.$lte = Number(maxPrice);
    }

    if (rating) {
      query.rating = { $gte: Number(rating) };
    }

    let sortOption = {};
    if (sort === 'price-asc') sortOption = { price: 1 };
    else if (sort === 'price-desc') sortOption = { price: -1 };
    else if (sort === 'rating') sortOption = { rating: -1 };
    else if (sort === 'newest') sortOption = { createdAt: -1 };

    const parsedPage = Number(page);
    const parsedLimit = Number(limit);
    const skip = (parsedPage - 1) * parsedLimit;

    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(parsedLimit);

    res.status(200).json({
      products,
      total,
      page: parsedPage,
      totalPages: Math.ceil(total / parsedLimit),
    });
  } catch (error) {
    next(error);
  }
};

exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findOne({
      $or: [{ _id: mongoose.Types.ObjectId.isValid(req.params.id) ? req.params.id : null }, { id: req.params.id }, { slug: req.params.id }]
    });
    if (!product) {
      // Fallback search to handle custom string IDs (e.g. prod-1)
      const fallbackProduct = await Product.findOne({ id: req.params.id });
      if (!fallbackProduct) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      return res.status(200).json(fallbackProduct);
    }
    res.status(200).json(product);
  } catch (error) {
    // If ObjectId conversion failed, fallback check string id
    try {
      const fallbackProduct = await Product.findOne({ id: req.params.id });
      if (fallbackProduct) return res.status(200).json(fallbackProduct);
    } catch (_) {}
    next(error);
  }
};

const mongoose = require('mongoose');

exports.getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ isFeatured: true }).limit(8);
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

exports.getBrands = async (req, res, next) => {
  try {
    const brands = await Product.distinct('brand');
    res.status(200).json(brands.sort());
  } catch (error) {
    next(error);
  }
};
