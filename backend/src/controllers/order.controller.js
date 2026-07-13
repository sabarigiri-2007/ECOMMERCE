const Order = require('../models/Order');
const Cart = require('../models/Cart');

exports.placeOrder = async (req, res, next) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal >= 500 ? 0 : 40;
    const total = subtotal + shipping;

    const orderId = 'ORD-' + new Date().getFullYear() + '-' + String(Date.now()).slice(-4);

    const order = await Order.create({
      id: orderId,
      userId: req.user.id || req.user._id.toString(),
      items,
      shippingAddress,
      subtotal,
      shipping,
      discount: 0,
      total,
      status: 'confirmed',
      paymentMethod,
      paymentStatus: paymentMethod === 'Cash on Delivery' ? 'pending' : 'paid',
      expectedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      trackingId: 'FKRT' + Date.now()
    });

    // Clear cart after placing order successfully
    const cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.items = [];
      await cart.save();
    }

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

exports.getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user.id || req.user._id.toString() }).sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};

exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findOne({
      $or: [{ _id: mongoose.Types.ObjectId.isValid(req.params.id) ? req.params.id : null }, { id: req.params.id }]
    });
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.status(200).json(order);
  } catch (error) {
    next(error);
  }
};

const mongoose = require('mongoose');
