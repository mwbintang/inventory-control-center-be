import { sequelize } from '../config/database';
import { Product } from '../models/Product';
import { Category } from '../models/Category';
import { StockLog } from '../models/StockLog';

export class InventoryService {
  async reduceStock(id: number, quantity: number) {
    if (!quantity || quantity <= 0) {
      const error: any = new Error('Quantity must be a positive integer.');
      error.status = 400;
      throw error;
    }

    // Start a transaction
    const t = await sequelize.transaction();

    try {
      // Use pessimistic locking to prevent race conditions during concurrent requests
      const product = await Product.findByPk(id, {
        transaction: t,
        lock: t.LOCK.UPDATE
      });

      if (!product) {
        const error: any = new Error('Product not found.');
        error.status = 404;
        throw error;
      }

      if (product.dataValues.stock < quantity) {
        const error: any = new Error('Insufficient stock.');
        error.status = 400;
        throw error;
      }

      const previousStock = product.dataValues.stock;
      const newStock = previousStock - quantity;

      // Update product stock
      await product.update(
        { stock: newStock },
        { transaction: t }
      );

      // Create StockLog
      await StockLog.create(
        {
          productId: product.id,
          previousStock,
          newStock,
          quantityReduced: quantity,
        },
        { transaction: t }
      );

      // Commit transaction
      await t.commit();

      return product;
    } catch (error) {
      // Rollback transaction on any error
      await t.rollback();
      throw error;
    }
  }

  async getReport() {
    // Fetch products with eager loading of category
    const products = await Product.findAll({
      include: [
        {
          model: Category,
          attributes: ['id', 'name'], // Select specific fields from category
        },
      ],
    });

    return products;
  }
}

export const inventoryService = new InventoryService();
