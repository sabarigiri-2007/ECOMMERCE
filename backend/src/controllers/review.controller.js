const Product = require('../models/Product');
const Review = require('../models/Review');

exports.getReviewsByProduct = async (req, res, next) => {
  try {
    const reviews = await Review.find({ product: req.params.productId }).sort({ createdAt: -1 });
    res.status(200).json(reviews);
  } catch (error) {
    next(error);
  }
};

exports.addReview = async (req, res, next) => {
  try {
    const { productId, rating, comment } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    const review = await Review.create({
      user: req.user._id,
      userName: req.user.name,
      userAvatar: req.user.avatar,
      product: product._id,
      rating: Number(rating),
      comment,
      verifiedPurchase: true // Simple assumption
    });

    // Update product rating stats
    const allReviews = await Review.find({ product: product._id });
    const count = allReviews.length;
    const avg = allReviews.reduce((sum, r) => sum + r.rating, 0) / count;

    product.reviewCount = count;
    product.rating = parseFloat(avg.toFixed(1));
    // Embed inside product array for fast detail-page access
    product.reviews.push({
      userId: req.user._id.toString(),
      userName: req.user.name,
      userAvatar: req.user.avatar,
      rating: Number(rating),
      comment,
      date: new Date().toISOString().split('T')[0]
    });
    await product.save();

    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
};
