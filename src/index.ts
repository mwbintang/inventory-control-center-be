import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { sequelize } from './config/database';
import inventoryRoutes from './routes/inventoryRoutes';
import { errorHandler } from './middlewares/errorHandler';

dotenv.config();

export const app = express();
const port = process.env.PORT || 3000;

// Enable CORS
app.use(cors());

app.use(express.json());

// Routes with /api prefix
app.use('/api/inventory', inventoryRoutes);

// Error handler middleware (must be after routes)
app.use(errorHandler);

// Setup database connection and start server
const startServer = async () => {
  try {
    // Sync models with database (creates tables if they don't exist)
    await sequelize.sync({ alter: true });
    console.log('Database connected and models synced.');

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

if (require.main === module) {
  startServer();
}
