import { Router } from 'express';
import { listActive, getListing, createListing, myListings } from '../controllers/surplusController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();
router.get('/', listActive);
router.get('/mine', requireAuth, requireRole('farmer'), myListings);
router.get('/:id', getListing);
router.post('/', requireAuth, requireRole('farmer'), createListing);
export default router;
