import User from '../models/User.js';
import FarmerProfile from '../models/FarmerProfile.js';
import DeliveryProfile from '../models/DeliveryProfile.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Category from '../models/Category.js';
import Notification from '../models/Notification.js';
import PlatformSettings from '../models/PlatformSettings.js';
import AuditLog from '../models/AuditLog.js';
import SurplusListing from '../models/SurplusListing.js';

async function audit(req, action, targetType, targetId, meta) {
  await AuditLog.create({ actor: req.user._id, action, targetType, targetId, meta });
}

export async function dashboard(req, res) {
  const [users, customers, farmers, verifiedFarmers, pendingFarmers, deliveryPartners,
    products, pendingProducts, orders, delivered, cancelled] = await Promise.all([
    User.countDocuments(), User.countDocuments({ role: 'customer' }),
    User.countDocuments({ role: 'farmer' }),
    FarmerProfile.countDocuments({ verified: true }),
    FarmerProfile.countDocuments({ verified: false }),
    DeliveryProfile.countDocuments({ verified: true }),
    Product.countDocuments({ deletedAt: null }),
    Product.countDocuments({ status: 'pending', deletedAt: null }),
    Order.countDocuments(), Order.countDocuments({ status: 'delivered' }),
    Order.countDocuments({ status: { $in: ['cancelled', 'rejected'] } }),
  ]);

  const gmv = await Order.aggregate([
    { $match: { status: { $nin: ['cancelled', 'rejected'] } } },
    { $group: { _id: null, total: { $sum: '$total' } } },
  ]);

  const settings = (await PlatformSettings.findOne()) || {};
  const revenue = Math.round((gmv[0]?.total || 0) * ((settings.commissionPercent || 10) / 100));

  res.json({
    success: true,
    data: { users, customers, farmers, verifiedFarmers, pendingFarmers, deliveryPartners,
      products, pendingProducts, orders, delivered, cancelled,
      gmv: gmv[0]?.total || 0, revenue },
  });
}

export async function listUsers(req, res) {
  const filter = req.query.role ? { role: req.query.role } : {};
  const items = await User.find(filter).select('-password').sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: { items } });
}

export async function setUserStatus(req, res) {
  const { status } = req.body; // active | suspended
  if (!['active', 'suspended'].includes(status)) {
    return res.status(400).json({ success: false, message: 'Status must be active or suspended.' });
  }
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ success: false, message: 'User not found.' });
  if (user.role === 'admin') return res.status(403).json({ success: false, message: 'Admin accounts cannot be suspended here.' });

  user.status = status;
  await user.save();
  await audit(req, `user.${status === 'active' ? 'activated' : 'suspended'}`, 'User', user._id, { email: user.email });
  res.json({ success: true, message: `Account ${status === 'active' ? 'activated' : 'suspended'} (recorded in audit log).`, data: { user: user.toSafeJSON() } });
}

export async function verifyFarmer(req, res) {
  const { approve } = req.body;
  const profile = await FarmerProfile.findOne({ user: req.params.id });
  if (!profile) return res.status(404).json({ success: false, message: 'Farmer profile not found.' });

  profile.verified = Boolean(approve);
  await profile.save();

  const user = await User.findById(req.params.id);
  if (approve && user.status === 'pending') { user.status = 'active'; await user.save(); }

  await audit(req, approve ? 'farmer.verified' : 'farmer.rejected', 'User', req.params.id);
  await Notification.create({
    user: req.params.id,
    title: approve ? 'Farm verified!' : 'Verification update',
    body: approve ? 'Your farm is verified. You can now list products on the marketplace.' : 'Your verification was not approved. Contact support for details.',
    link: '/farmer/dashboard',
  });
  res.json({ success: true, message: approve ? 'Farm verified.' : 'Verification rejected.', data: { profile } });
}

export async function verifyDelivery(req, res) {
  const { approve } = req.body;
  const profile = await DeliveryProfile.findOne({ user: req.params.id });
  if (!profile) return res.status(404).json({ success: false, message: 'Delivery profile not found.' });
  profile.verified = Boolean(approve);
  await profile.save();

  const user = await User.findById(req.params.id);
  if (approve && user.status === 'pending') { user.status = 'active'; await user.save(); }

  await audit(req, approve ? 'delivery.verified' : 'delivery.rejected', 'User', req.params.id);
  res.json({ success: true, message: approve ? 'Delivery partner verified.' : 'Application rejected.', data: { profile } });
}

export async function pendingVerifications(_req, res) {
  const [farmers, delivery] = await Promise.all([
    FarmerProfile.find({ verified: false }).populate('user', '-password').lean(),
    DeliveryProfile.find({ verified: false }).populate('user', '-password').lean(),
  ]);
  res.json({ success: true, data: { farmers, delivery } });
}

// product moderation
export async function moderateProduct(req, res) {
  const { approve } = req.body;
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
  product.status = approve ? 'approved' : 'rejected';
  await product.save();

  await audit(req, approve ? 'product.approved' : 'product.rejected', 'Product', product._id);
  await Notification.create({
    user: product.farmer,
    title: approve ? 'Product approved' : 'Product needs changes',
    body: approve ? `"${product.name}" is now live on the marketplace.` : `"${product.name}" was not approved. Please review and resubmit.`,
    link: '/farmer/products',
  });
  res.json({ success: true, message: approve ? 'Product approved.' : 'Product rejected.', data: { product } });
}

export async function pendingProducts(_req, res) {
  const items = await Product.find({ status: 'pending', deletedAt: null }).populate('farmer', 'name').lean();
  res.json({ success: true, data: { items } });
}

export async function allOrders(_req, res) {
  const items = await Order.find().sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: { items } });
}

export async function listCategories(_req, res) {
  const items = await Category.find().sort({ name: 1 }).lean();
  res.json({ success: true, data: { items } });
}

export async function upsertCategory(req, res) {
  const { name, slug, description } = req.body;
  if (!name) return res.status(400).json({ success: false, message: 'Category name is required.' });
  const category = await Category.findOneAndUpdate(
    { slug: slug || name.toLowerCase().replace(/\s+/g, '-') },
    { name, description },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );
  res.json({ success: true, message: 'Category saved.', data: { category } });
}

export async function listComplaints(_req, res) {
  const items = await (await import('../models/Complaint.js')).default.find().populate('user', 'name').sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: { items } });
}

export async function resolveComplaint(req, res) {
  const Complaint = (await import('../models/Complaint.js')).default;
  const complaint = await Complaint.findByIdAndUpdate(req.params.id, { status: 'resolved' }, { new: true });
  if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found.' });
  res.json({ success: true, message: 'Complaint resolved.', data: { complaint } });
}

export async function updateSettings(req, res) {
  const allowed = ['commissionPercent', 'codEnabled', 'minOrderValue', 'deliveryBaseCharge', 'supportPhone', 'supportEmail'];
  const updates = {};
  for (const k of allowed) if (req.body[k] !== undefined) updates[k] = req.body[k];
  const settings = await PlatformSettings.findOneAndUpdate({}, updates, { new: true, upsert: true, setDefaultsOnInsert: true });
  await audit(req, 'settings.updated', 'PlatformSettings', settings._id, updates);
  res.json({ success: true, message: 'Settings saved.', data: { settings } });
}

export async function getSettings(_req, res) {
  const settings = (await PlatformSettings.findOne()) || (await PlatformSettings.create({}));
  res.json({ success: true, data: { settings } });
}

export async function surplusAnalytics(_req, res) {
  const listings = await SurplusListing.find().lean();
  const listed = listings.reduce((s, l) => s + l.quantity, 0);
  const sold = listings.reduce((s, l) => s + (l.soldQuantity || 0), 0);
  const revenue = listings.reduce((s, l) => s + (l.soldQuantity || 0) * l.discountedPrice, 0);
  const expiredUnsold = listings.filter((l) => l.status === 'expired').reduce((s, l) => s + (l.quantity - (l.soldQuantity || 0)), 0);
  res.json({ success: true, data: { listed, sold, revenue, expiredUnsold } });
}
