const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const { verifyToken } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');

router.use(verifyToken, requireRole('admin'));

router.get('/users', adminController.getUsers);
router.get('/stats', adminController.getStats);
router.get('/orders', adminController.getOrders);
router.put('/products/:id/approve', adminController.approveProduct);

module.exports = router;
