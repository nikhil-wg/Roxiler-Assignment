const express = require('express');
const router = express.Router();

// POST /api/orders/checkout - Process checkout
router.post('/checkout', (req, res) => {
  try {
    const { items, customerInfo } = req.body;
    
    // Validate request
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Cart items are required'
      });
    }
    
    // Calculate totals
    const subtotal = items.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + tax;
    
    // Create order object
    const order = {
      id: `ORDER-${Date.now()}`,
      items,
      customerInfo,
      subtotal: parseFloat(subtotal.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };
    
    // Log order (simulating database save)
    console.log('🛍️  NEW ORDER PLACED:');
    console.log('=====================================');
    console.log(`Order ID: ${order.id}`);
    console.log(`Items: ${items.length}`);
    items.forEach(item => {
      console.log(`  - ${item.name} x${item.quantity} = $${(item.price * item.quantity).toFixed(2)}`);
    });
    console.log(`Subtotal: $${order.subtotal}`);
    console.log(`Tax (8%): $${order.tax}`);
    console.log(`Total: $${order.total}`);
    console.log(`Timestamp: ${order.createdAt}`);
    console.log('=====================================');
    
    // Simulate processing delay
    setTimeout(() => {
      res.json({
        success: true,
        message: 'Order placed successfully!',
        data: order
      });
    }, 1500);
    
  } catch (error) {
    console.error('Checkout error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process checkout'
    });
  }
});

module.exports = router;
