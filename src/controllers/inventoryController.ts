import { Request, Response, NextFunction } from 'express';
import { inventoryService } from '../services/inventoryService';

export const reduceStock = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    const product = await inventoryService.reduceStock(Number(id), Number(quantity));

    return res.status(200).json({
      message: 'Stock reduced successfully.',
      product,
    });
  } catch (error) {
    next(error);
  }
};

export const getReport = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await inventoryService.getReport();

    return res.status(200).json({ data: products });
  } catch (error) {
    next(error);
  }
};
