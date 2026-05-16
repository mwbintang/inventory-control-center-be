import { Router } from 'express';
import { reduceStock, getReport } from '../controllers/inventoryController';

const router = Router();

router.patch('/:id/reduce', reduceStock);
router.get('/report', getReport);

export default router;
