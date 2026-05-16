import request from 'supertest';
import { app } from '../index';
import { sequelize } from '../config/database';
import { Product, Category, StockLog } from '../models';

describe('Inventory Race Condition Test', () => {
  beforeAll(async () => {
    // Sync DB
    await sequelize.sync({ force: true });
    
    // Seed initial data
    const category = await Category.create({ name: 'Electronics' });
    await Product.create({
      id: 1,
      name: 'Test Product',
      stock: 100,
      categoryId: category.id,
    });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should handle concurrent stock reduction requests correctly (race condition prevention)', async () => {
    // We start with 100 stock. We will send two concurrent requests to reduce stock by 10 and 20.
    // If no race condition occurs, final stock should be 70.
    
    const request1 = request(app)
      .patch('/api/inventory/1/reduce')
      .send({ quantity: 10 });
      
    const request2 = request(app)
      .patch('/api/inventory/1/reduce')
      .send({ quantity: 20 });

    const [res1, res2] = await Promise.all([request1, request2]);

    expect(res1.status).toBe(200);
    expect(res2.status).toBe(200);

    const product = await Product.findByPk(1);
    expect(product?.stock).toBe(70);

    const logs = await StockLog.findAll({ where: { productId: 1 } });
    expect(logs.length).toBe(2);
    
    // Ensure the total quantity reduced in logs is 30
    const totalReduced = logs.reduce((sum, log) => sum + log.quantityReduced, 0);
    expect(totalReduced).toBe(30);
  });
});
