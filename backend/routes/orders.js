import { Router } from 'express';
import {
  placeOrder, myOrders, trackOrder, cancelOrder, farmerUpdateOrder, farmerOrders,
  claimDelivery, deliveryUpdate, deliveryAssignments, deliveryAvailable,
} from '../controllers/orderController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

// customer
router.post('/', requireAuth, requireRole('customer'), placeOrder);
router.get('/mine', requireAuth, myOrders);
router.get('/track/:code', requireAuth, trackOrder);
router.post('/:id/cancel', requireAuth, requireRole('customer'), cancelOrder);

// farmer
router.get('/farmer/all', requireAuth, requireRole('farmer'), farmerOrders);
router.patch('/farmer/:id/status', requireAuth, requireRole('farmer'), farmerUpdateOrder);

// delivery
router.get('/delivery/available', requireAuth, requireRole('delivery'), deliveryAvailable);
router.get('/delivery/assignments', requireAuth, requireRole('delivery'), deliveryAssignments);
router.post('/delivery/:id/claim', requireAuth, requireRole('delivery'), claimDelivery);
router.patch('/delivery/:id/status', requireAuth, requireRole('delivery'), deliveryUpdate);

export default router;
