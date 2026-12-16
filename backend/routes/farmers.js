import { Router } from 'express';
import FarmerProfile from '../models/FarmerProfile.js';
import User from '../models/User.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

// public farmer directory
router.get('/', async (_req, res) => {
  const items = await FarmerProfile.find({ verified: true })
    .populate('user', 'name avatarUrl')
    .lean();
  res.json({
    success: true,
    data: { items: items.map((f) => ({ ...f, name: f.user?.name, avatarUrl: f.user?.avatarUrl, farmer: f.user?._id })) },
  });
});

router.get('/:id', async (req, res) => {
  const farmer = await FarmerProfile.findById(req.params.id).populate('user', 'name avatarUrl').lean()
    || await FarmerProfile.findOne({ user: req.params.id }).populate('user', 'name avatarUrl').lean();
  if (!farmer) return res.status(404).json({ success: false, message: 'Farm not found.' });
  res.json({ success: true, data: { farmer: { ...farmer, name: farmer.user?.name, avatarUrl: farmer.user?.avatarUrl } } });
});

// FARMER: update my own profile
router.put('/me', requireAuth, requireRole('farmer'), async (req, res) => {
  const allowed = ['farmName', 'farmDescription', 'farmImages', 'certifications', 'deliveryAvailable', 'pickupAvailable'];
  const updates = {};
  for (const k of allowed) if (req.body[k] !== undefined) updates[k] = req.body[k];
  if (req.body.location) updates.location = req.body.location;
  const profile = await FarmerProfile.findOneAndUpdate({ user: req.user._id }, updates, { new: true });
  if (!profile) return res.status(404).json({ success: false, message: 'Farmer profile not found.' });
  res.json({ success: true, message: 'Farm profile updated.', data: { profile } });
});

export default router;
