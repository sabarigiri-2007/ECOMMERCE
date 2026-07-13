const Product = require('../models/Product');

exports.getSellerProducts = async (req, res, next) => {
  try {
    // Seller gets their own products
    const products = await Product.find({ sellerId: req.user.id || req.user._id.toString() });
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

exports.addProduct = async (req, res, next) => {
  try {
    const productData = req.body;
    const sellerId = req.user.id || req.user._id.toString();
    const sellerName = req.user.storeName || req.user.name;

    const slug = productData.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '-' + Date.now();

    const newProduct = await Product.create({
      ...productData,
      id: 'prod-' + Date.now(),
      slug,
      sellerId,
      sellerName,
      images: productData.images && productData.images.length > 0
        ? productData.images
        : [`https://picsum.photos/seed/${slug}/600/600`]
    });

    res.status(201).json(newProduct);
  } catch (error) {
    next(error);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    // Restrict updates to owner seller
    if (product.sellerId !== (req.user.id || req.user._id.toString())) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    Object.assign(product, req.body);
    await product.save();
    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    if (product.sellerId !== (req.user.id || req.user._id.toString())) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    await Product.deleteOne({ _id: req.params.id });
    res.status(200).json({ success: true });
  } catch (error) {
    next(error);
  }
};
