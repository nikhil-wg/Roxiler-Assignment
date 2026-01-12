const request = require('supertest');
const app = require('../server');

describe('Products API', () => {
  describe('GET /api/products', () => {
    it('should return all products', async () => {
      const response = await request(app)
        .get('/api/products')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data.length).toBeGreaterThan(0);
      expect(response.body.count).toBe(response.body.data.length);
      
      // Check product structure
      const product = response.body.data;
      expect(product).toHaveProperty('id');
      expect(product).toHaveProperty('name');
      expect(product).toHaveProperty('price');
      expect(product).toHaveProperty('imageUrl');
      expect(product).toHaveProperty('description');
    });
  });

  describe('GET /api/products/:id', () => {
    it('should return a specific product', async () => {
      const response = await request(app)
        .get('/api/products/1')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id', 1);
      expect(response.body.data).toHaveProperty('name');
      expect(response.body.data).toHaveProperty('price');
    });

    it('should return 404 for non-existent product', async () => {
      const response = await request(app)
        .get('/api/products/999')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Product not found');
    });
  });

  describe('POST /api/checkout', () => {
    it('should process checkout successfully', async () => {
      const cartItems = [
        { productId: 1, quantity: 2 },
        { productId: 2, quantity: 1 }
      ];

      const response = await request(app)
        .post('/api/checkout')
        .send({ cartItems })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Order processed successfully');
      expect(response.body.data).toHaveProperty('orderId');
      expect(response.body.data).toHaveProperty('totalAmount');
      expect(response.body.data.items).toHaveLength(2);
    });

    it('should return 400 for empty cart', async () => {
      const response = await request(app)
        .post('/api/checkout')
        .send({ cartItems: [] })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Cart items are required');
    });

    it('should return 404 for invalid product ID', async () => {
      const cartItems = [{ productId: 999, quantity: 1 }];

      const response = await request(app)
        .post('/api/checkout')
        .send({ cartItems })
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Product with ID 999 not found');
    });
  });

  describe('GET /health', () => {
    it('should return server health status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body.status).toBe('OK');
      expect(response.body.message).toBe('Server is running');
    });
  });
});
