const express = require('express');
const router = express.Router();
const { getAllProducts, getProductById } = require('../controllers/productController');
const { processCheckout } = require('../controllers/orderController');

// Product routes
router.get('/products', getAllProducts);
router.get('/products/:id', getProductById);

// Order routes
router.post('/checkout', processCheckout);

module.exports = router;
