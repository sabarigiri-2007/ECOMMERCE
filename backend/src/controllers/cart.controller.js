const Cart = require('../models/Cart');

exports.getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }
    // Return the items array directly to match frontend's expected flat array format
    res.status(200).json(cart.toJSON().items);
  } catch (error) {
    next(error);
  }
};

exports.addToCart = async (req, res, next) => {
  try {
    const { productId, name, image, price, variant, sellerId, sellerName } = req.body;
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    const existingItem = cart.items.find(
      (item) => item.productId === productId && item.variant === variant
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.items.push({ productId, name, image, price, variant, sellerId, sellerName, quantity: 1 });
    }

    await cart.save();
    res.status(200).json(cart.toJSON().items);
  } catch (error) {
    next(error);
  }
};

exports.updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ success: false, message: 'Cart not found' });

    const item = cart.items.find((item) => item._id.toString() === req.params.id);
    if (item) {
      item.quantity = quantity;
    }
    // Filter out items with 0 or negative quantities
    cart.items = cart.items.filter((item) => item.quantity > 0);
    
    await cart.save();
    res.status(200).json(cart.toJSON().items);
  } catch (error) {
    next(error);
  }
};

exports.removeFromCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ success: false, message: 'Cart not found' });

    cart.items = cart.items.filter((item) => item._id.toString() !== req.params.id);
    await cart.save();
    res.status(200).json(cart.toJSON().items);
  } catch (error) {
    next(error);
  }
};

exports.clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.items = [];
      await cart.save();
    }
    res.status(200).json([]);
  } catch (error) {
    next(error);
  }
};
