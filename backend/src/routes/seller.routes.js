const express = require('express');
const router = express.Router();
const sellerController = require('../controllers/seller.controller');
const { verifyToken } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');

router.use(verifyToken, requireRole('seller'));

router.get('/products', sellerController.getSellerProducts);
router.post('/products', sellerController.addProduct);
router.put('/products/:id', sellerController.updateProduct);
router.delete('/products/:id', sellerController.deleteProduct);

module.exports = router;
