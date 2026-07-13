require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./src/config/db');
const { errorHandler, notFound } = require('./src/middleware/error.middleware');

// Initialize database connection
connectDB();

const app = express();

// Middlewares
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Handle favicon requests to prevent 404/refresh issues
app.get('/favicon.ico', (req, res) => res.status(204).end());

// REST Route Endpoints mapping exactly to frontend API service layer
app.use('/api/auth', require('./src/routes/auth.routes'));
app.use('/api/products', require('./src/routes/product.routes'));
app.use('/api/categories', require('./src/routes/category.routes'));
app.use('/api/cart', require('./src/routes/cart.routes'));
app.use('/api/orders', require('./src/routes/order.routes'));
app.use('/api/reviews', require('./src/routes/review.routes'));
app.use('/api/payments', require('./src/routes/payment.routes'));
app.use('/api/seller', require('./src/routes/seller.routes'));
app.use('/api/admin', require('./src/routes/admin.routes'));

// Catch-all & Error Handlers
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server up and running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
