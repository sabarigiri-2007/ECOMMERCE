const Payment = require('../models/Payment');

exports.createPaymentIntent = async (req, res, next) => {
  try {
    const { amount, orderId } = req.body;
    // Stubbed response mock matching stripe/razorpay response shapes
    const mockIntent = {
      id: 'pi_' + Date.now(),
      amount,
      clientSecret: 'mock_secret_' + Date.now(),
      status: 'requires_payment_method',
      orderId
    };
    res.status(200).json(mockIntent);
  } catch (error) {
    next(error);
  }
};

exports.webhookHandler = async (req, res, next) => {
  try {
    const { transactionId, orderId, status } = req.body;
    const payment = await Payment.create({
      orderId,
      amount: req.body.amount || 0,
      transactionId: transactionId || 'txn_' + Date.now(),
      status: status || 'completed'
    });
    res.status(200).json({ success: true, payment });
  } catch (error) {
    next(error);
  }
};
