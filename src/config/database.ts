import { Sequelize } from 'sequelize-typescript';
import dotenv from 'dotenv';
import { Category, Product, StockLog } from '../models';

dotenv.config();

export const sequelize = new Sequelize({
  dialect: 'mysql',
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'inventory_db',
  models: [Category, Product, StockLog],
  logging: false, // Set to console.log to see SQL queries
});
