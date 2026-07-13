const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/payment.controller');
const { verifyToken } = require('../middleware/auth.middleware');

router.post('/create-intent', verifyToken, paymentController.createPaymentIntent);
router.post('/webhook', paymentController.webhookHandler);

module.exports = router;
