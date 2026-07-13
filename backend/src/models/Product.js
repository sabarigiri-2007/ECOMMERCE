const mongoose = require('mongoose');

const variantSchema = new mongoose.Schema({
  label: { type: String, required: true },
  value: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, required: true, default: 0 }
});

const reviewEmbedSchema = new mongoose.Schema({
  userId: { type: String },
  userName: { type: String },
  userAvatar: { type: String },
  rating: { type: Number, required: true },
  comment: { type: String },
  date: { type: String },
  helpful: { type: Number, default: 0 }
});

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  brand: { type: String, required: true },
  category: { type: String, required: true }, // Store raw string name for frontend compatibility
  categoryId: { type: String }, // Store raw string ID or ObjectId
  price: { type: Number, required: true },
  originalPrice: { type: Number, required: true },
  images: [{ type: String }],
  variants: [variantSchema],
  rating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  reviews: [reviewEmbedSchema],
  stock: { type: Number, required: true, default: 0 },
  isFeatured: { type: Boolean, default: false },
  sellerId: { type: String, required: true },
  sellerName: { type: String, required: true },
  tags: [{ type: String }]
}, {
  timestamps: true,
  toJSON: {
    virtuals: true,
    transform: function (doc, ret) {
      ret.id = ret._id.toString();
      delete ret._id;
      delete ret.__v;
      if (ret.variants) {
        ret.variants.forEach(v => {
          v.id = v._id.toString();
          delete v._id;
        });
      }
      if (ret.reviews) {
        ret.reviews.forEach(r => {
          r.id = r._id.toString();
          delete r._id;
        });
      }
      return ret;
    }
  }
});

// Compute discount dynamically
productSchema.virtual('discount').get(function () {
  if (this.originalPrice > this.price) {
    return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
  }
  return 0;
});

module.exports = mongoose.model('Product', productSchema);
