const products = require('../data/products');

// Process checkout with cart items
const processCheckout = (req, res) => {
  try {
    const { cartItems } = req.body;
    
    // Validate request body
    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Cart items are required and must be a non-empty array'
      });
    }
    
    // Validate each cart item
    for (const item of cartItems) {
      if (!item.productId || !item.quantity || item.quantity <= 0) {
        return res.status(400).json({
          success: false,
          error: 'Each cart item must have productId and positive quantity'
        });
      }
      
      // Check if product exists
      const product = products.find(p => p.id === parseInt(item.productId));
      if (!product) {
        return res.status(404).json({
          success: false,
          error: `Product with ID ${item.productId} not found`
        });
      }
    }
    
    // Calculate order total and prepare order data
    let orderTotal = 0;
    const orderItems = cartItems.map(item => {
      const product = products.find(p => p.id === parseInt(item.productId));
      const itemTotal = product.price * item.quantity;
      orderTotal += itemTotal;
      
      return {
        productId: item.productId,
        productName: product.name,
        price: product.price,
        quantity: item.quantity,
        total: itemTotal
      };
    });
    
    // Create order object
    const order = {
      orderId: `ORD-${Date.now()}`,
      items: orderItems,
      totalAmount: parseFloat(orderTotal.toFixed(2)),
      orderDate: new Date().toISOString(),
      status: 'confirmed'
    };
    
    // Log order to console (in production, save to database)
    console.log('=== NEW ORDER RECEIVED ===');
    console.log('Order ID:', order.orderId);
    console.log('Items:');
    orderItems.forEach(item => {
      console.log(`- ${item.productName} x ${item.quantity} = $${item.total.toFixed(2)}`);
    });
    console.log(`Total: $${order.totalAmount}`);
    console.log('Order Date:', order.orderDate);
    console.log('==========================');
    
    // Return success response
    res.json({
      success: true,
      message: 'Order processed successfully',
      data: order
    });
    
  } catch (error) {
    console.error('Error processing checkout:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process checkout'
    });
  }
};

module.exports = {
  processCheckout
};
