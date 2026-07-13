const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  name: { type: String, required: true },
  image: { type: String, required: true },
  price: { type: Number, required: true },
  variant: { type: String },
  sellerId: { type: String, required: true },
  sellerName: { type: String, required: true },
  quantity: { type: Number, required: true }
});

const orderSchema = new mongoose.Schema({
  id: { type: String }, // Store custom order ID (e.g. ORD-...)
  userId: { type: String, required: true }, // Store string format to match frontend mock
  items: [orderItemSchema],
  shippingAddress: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    line1: { type: String, required: true },
    line2: { type: String },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
    type: { type: String }
  },
  subtotal: { type: Number, required: true },
  shipping: { type: Number, required: true, default: 0 },
  discount: { type: Number, default: 0 },
  total: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['placed', 'confirmed', 'shipped', 'delivered', 'cancelled'], 
    default: 'placed' 
  },
  paymentMethod: { type: String, required: true },
  paymentStatus: { 
    type: String, 
    enum: ['pending', 'paid', 'failed'], 
    default: 'pending' 
  },
  trackingId: { type: String },
  expectedDelivery: { type: String }
}, {
  timestamps: true,
  toJSON: {
    virtuals: true,
    transform: function (doc, ret) {
      if (!ret.id) {
        ret.id = ret._id.toString();
      }
      delete ret._id;
      delete ret.__v;
      if (ret.items) {
        ret.items.forEach(item => {
          if (!item.id) {
            item.id = item._id ? item._id.toString() : undefined;
          }
          delete item._id;
        });
      }
      return ret;
    }
  }
});

module.exports = mongoose.model('Order', orderSchema);
