import { Router } from 'express';
import authRoutes from './auth.js';
import productRoutes from './products.js';
import orderRoutes from './orders.js';
import farmerRoutes from './farmers.js';
import surplusRoutes from './surplus.js';
import adminRoutes from './admin.js';
import miscRoutes from './misc.js';

const router = Router();
router.use('/auth', authRoutes);
router.use('/products', productRoutes);
router.use('/orders', orderRoutes);
router.use('/farmers', farmerRoutes);
router.use('/surplus', surplusRoutes);
router.use('/admin', adminRoutes);
router.use('/', miscRoutes);
export default router;
