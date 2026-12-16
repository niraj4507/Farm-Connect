import { Router } from 'express';
import FarmerProfile from '../models/FarmerProfile.js';
import {
  dashboard, listUsers, setUserStatus, verifyFarmer, verifyDelivery, pendingVerifications,
  moderateProduct, pendingProducts, allOrders, listCategories, upsertCategory,
  listComplaints, resolveComplaint, updateSettings, getSettings, surplusAnalytics,
} from '../controllers/adminController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();
router.use(requireAuth, requireRole('admin'));

router.get('/dashboard', dashboard);
router.get('/users', listUsers);
router.patch('/users/:id/status', setUserStatus);
router.get('/verifications/pending', pendingVerifications);
router.patch('/verifications/farmer/:id', verifyFarmer);
router.patch('/verifications/delivery/:id', verifyDelivery);
router.get('/products/pending', pendingProducts);
router.patch('/products/:id/moderate', moderateProduct);
router.get('/orders', allOrders);
router.get('/categories', listCategories);
router.post('/categories', upsertCategory);
router.get('/complaints', listComplaints);
router.patch('/complaints/:id/resolve', resolveComplaint);
router.get('/settings', getSettings);
router.put('/settings', updateSettings);
router.get('/analytics/surplus', surplusAnalytics);

// public farmer directory (readable by everyone, admin helper)
router.get('/farmers', async (_req, res) => {
  const items = await FarmerProfile.find({ verified: true }).populate('user', 'name avatarUrl').lean();
  res.json({ success: true, data: { items: items.map((f) => ({ ...f, name: f.user?.name, avatarUrl: f.user?.avatarUrl })) } });
});

export default router;
