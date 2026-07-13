const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/category.controller');
const { verifyToken } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');

router.get('/', categoryController.getCategories);
router.post('/', verifyToken, requireRole('admin'), categoryController.createCategory);

module.exports = router;
