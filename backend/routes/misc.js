import { Router } from 'express';
import Address from '../models/Address.js';
import Review from '../models/Review.js';
import Notification from '../models/Notification.js';
import Complaint from '../models/Complaint.js';
import Category from '../models/Category.js';
import PlatformSettings from '../models/PlatformSettings.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// public: categories & platform settings (commission is not secret but not needed client-side)
router.get('/categories', async (_req, res) => {
  const items = await Category.find().sort({ name: 1 }).lean();
  res.json({ success: true, data: { items } });
});

router.get('/settings', async (_req, res) => {
  const settings = (await PlatformSettings.findOne()) || (await PlatformSettings.create({}));
  res.json({ success: true, data: { settings } });
});

// addresses (customer)
router.get('/addresses', requireAuth, async (req, res) => {
  const items = await Address.find({ user: req.user._id }).sort({ isDefault: -1, createdAt: -1 }).lean();
  res.json({ success: true, data: { items } });
});
router.post('/addresses', requireAuth, async (req, res) => {
  const { label, province, district, municipality, ward, street, phone, isDefault } = req.body;
  if (!province || !district || !municipality || !phone) {
    return res.status(400).json({ success: false, message: 'Province, district, municipality and phone are required.' });
  }
  const address = await Address.create({ user: req.user._id, label, province, district, municipality, ward, street, phone, isDefault: Boolean(isDefault) });
  if (address.isDefault) await Address.updateMany({ user: req.user._id, _id: { $ne: address._id } }, { isDefault: false });
  res.status(201).json({ success: true, message: 'Address saved.', data: { address } });
});
router.delete('/addresses/:id', requireAuth, async (req, res) => {
  await Address.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  res.json({ success: true, message: 'Address removed.' });
});

// reviews
router.get('/products/:id/reviews', async (req, res) => {
  const items = await Review.find({ product: req.params.id }).populate('customer', 'name avatarUrl').sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: { items: items.map((r) => ({ ...r, customerName: r.customer?.name })) } });
});
router.post('/products/:id/reviews', requireAuth, async (req, res) => {
  const { rating, comment } = req.body;
  const review = await Review.findOneAndUpdate(
    { product: req.params.id, customer: req.user._id },
    { rating, comment },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );
  res.status(201).json({ success: true, message: 'Thanks for your review!', data: { review } });
});

// notifications
router.get('/notifications', requireAuth, async (req, res) => {
  const items = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50).lean();
  res.json({ success: true, data: { items } });
});
router.patch('/notifications/:id/read', requireAuth, async (req, res) => {
  await Notification.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, { read: true });
  res.json({ success: true, message: 'Marked as read.' });
});

// complaints (customer creates, admin resolves)
router.post('/complaints', requireAuth, async (req, res) => {
  const { order, subject, message } = req.body;
  if (!subject || !message) return res.status(400).json({ success: false, message: 'Subject and message are required.' });
  const complaint = await Complaint.create({ user: req.user._id, order, subject, message });
  res.status(201).json({ success: true, message: 'We received your complaint and will follow up shortly.', data: { complaint } });
});
router.get('/complaints/mine', requireAuth, async (req, res) => {
  const items = await Complaint.find({ user: req.user._id }).sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: { items } });
});

export default router;
