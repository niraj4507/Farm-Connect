import crypto from 'crypto';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Address from '../models/Address.js';
import Notification from '../models/Notification.js';
import PlatformSettings from '../models/PlatformSettings.js';

function hashCode(otp) {
  return crypto.createHash('sha256').update(String(otp)).digest('hex');
}

export async function placeOrder(req, res) {
  const { items, address, paymentMethod = 'cod', deliveryCharge = 0 } = req.body;
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ success: false, message: 'Your cart is empty.' });
  }
  if (!address || !address.province || !address.district || !address.municipality || !address.ward) {
    return res.status(400).json({ success: false, message: 'A complete Nepalese delivery address is required.' });
  }

  const settings = await PlatformSettings.findOne() || await PlatformSettings.create({});
  if (paymentMethod === 'cod' && !settings.codEnabled) {
    return res.status(400).json({ success: false, message: 'Cash on Delivery is currently disabled.' });
  }

  // Re-validate every item against live stock and copy authoritative price.
  // findOneAndUpdate with $inc and a stock guard makes concurrent checkouts safe:
  // two customers buying the last unit cannot both succeed.
  const resolvedItems = [];
  for (const line of items) {
    const qty = Math.max(1, Math.floor(Number(line.quantity)));
    const product = await Product.findOneAndUpdate(
      { _id: line.productId, deletedAt: null, status: 'approved', stock: { $gte: qty } },
      { $inc: { stock: -qty } },
      { new: true }
    );
    if (!product) {
      // roll back what we already reserved so a failed checkout never eats stock
      for (const done of resolvedItems) {
        await Product.updateOne({ _id: done.product }, { $inc: { stock: done.quantity } });
      }
      return res.status(409).json({
        success: false,
        message: `Sorry – ${line.name || 'an item in your cart'} no longer has enough stock. Your cart was not charged.`,
      });
    }
    resolvedItems.push({
      product: product._id, name: product.name, image: product.images?.[0] || '',
      price: product.price, quantity: qty, unit: product.unit,
      farmer: product.farmer, farmerName: req.body.items.find((i) => i.productId === String(product._id))?.farmerName || 'FarmConnect Farmer',
    });
  }

  const subtotal = resolvedItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const total = subtotal + Number(deliveryCharge || 0);
  if (settings.minOrderValue && subtotal < settings.minOrderValue) {
    for (const done of resolvedItems) await Product.updateOne({ _id: done.product }, { $inc: { stock: done.quantity } });
    return res.status(400).json({ success: false, message: `Minimum order value is Rs. ${settings.minOrderValue}.` });
  }

  const otp = String(Math.floor(1000 + Math.random() * 9000));
  const order = await Order.create({
    code: `FC-${new Date().getFullYear()}-${Date.now().toString().slice(-6)}`,
    customer: req.user._id, customerName: req.user.name, customerPhone: address.phone,
    items: resolvedItems, address,
    subtotal, deliveryCharge: Number(deliveryCharge || 0), total,
    paymentMethod,
    paymentStatus: paymentMethod === 'cod' ? 'unpaid' : 'pending_payment',
    status: paymentMethod === 'cod' ? 'confirmed' : 'pending_payment',
    statusHistory: [{ status: 'confirmed', at: new Date(), note: 'Order placed', by: req.user._id }],
    deliveryOtpHash: hashCode(otp),
    deliveryOtpExpires: new Date(Date.now() + 24 * 3600 * 1000),
  });

  // notify every farmer involved
  const farmerIds = [...new Set(resolvedItems.map((i) => String(i.farmer)))];
  await Notification.insertMany(
    farmerIds.map((f) => ({
      user: f, title: 'New order received',
      body: `Order ${order.code} includes your products. Please review and accept.`,
      link: '/farmer/orders',
    }))
  );

  res.status(201).json({
    success: true,
    message: 'Order placed successfully.',
    data: {
      order: { ...order.toObject(), deliveryOtpHash: undefined },
      // OTP is returned once, over HTTPS, to the buyer only
      deliveryOtp: otp,
    },
  });
}

export async function myOrders(req, res) {
  const items = await Order.find({ customer: req.user._id }).sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: { items } });
}

export async function trackOrder(req, res) {
  const order = await Order.findOne({ code: req.params.code.toUpperCase() }).lean();
  if (!order) return res.status(404).json({ success: false, message: 'No order found with that code.' });
  // customers may only see their own orders
  if (String(order.customer) !== String(req.user._id) && !['admin'].includes(req.user.role)) {
    return res.status(403).json({ success: false, message: 'This order belongs to another account.' });
  }
  res.json({ success: true, data: { order: { ...order, deliveryOtpHash: undefined } } });
}

const CUSTOMER_ALLOWED = { confirmed: 'cancelled' };

export async function cancelOrder(req, res) {
  const { reason } = req.body;
  const order = await Order.findOne({ _id: req.params.id, customer: req.user._id });
  if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });

  const allowed = CUSTOMER_ALLOWED[order.status];
  if (!allowed) {
    return res.status(400).json({
      success: false,
      message: order.status === 'delivered'
        ? 'Delivered orders cannot be cancelled – contact support to report an issue.'
        : 'This order has already entered preparation and can no longer be cancelled.',
    });
  }

  order.status = allowed;
  order.cancellationReason = reason || 'Cancelled by customer';
  order.statusHistory.push({ status: allowed, at: new Date(), note: order.cancellationReason, by: req.user._id });

  // restock everything we reserved
  for (const item of order.items) {
    await Product.updateOne({ _id: item.product }, { $inc: { stock: item.quantity } });
  }
  if (order.paymentStatus === 'paid') order.status = 'refund_initiated';
  await order.save();

  res.json({ success: true, message: 'Order cancelled and stock restored.', data: { order } });
}

// FARMER: accept / reject / prepare / ready
export async function farmerUpdateOrder(req, res) {
  const { status, note } = req.body;
  const allowed = ['accepted', 'rejected', 'preparing', 'ready_for_pickup'];
  if (!allowed.includes(status)) {
    return res.status(400).json({ success: false, message: 'Farmers can only accept, reject, prepare or mark ready.' });
  }
  const order = await Order.findOne({ _id: req.params.id, 'items.farmer': req.user._id });
  if (!order) return res.status(404).json({ success: false, message: 'Order not found for your farm.' });
  if (!Order.canTransition(order.status, status)) {
    return res.status(400).json({ success: false, message: `Cannot move an order from "${order.status}" to "${status}".` });
  }

  order.status = status;
  if (status === 'rejected') {
    order.rejectionReason = note || 'Rejected by farmer';
    for (const item of order.items.filter((i) => String(i.farmer) === String(req.user._id))) {
      await Product.updateOne({ _id: item.product }, { $inc: { stock: item.quantity } });
    }
  }
  order.statusHistory.push({ status, at: new Date(), note, by: req.user._id });
  await order.save();

  await Notification.create({
    user: order.customer,
    title: `Order ${order.code} update`,
    body: note || `Your order is now "${status.replace(/_/g, ' ')}".`,
    link: '/customer/orders',
  });

  // when the farm is ready, open the assignment for delivery partners
  if (status === 'ready_for_pickup') {
    await Notification.create({
      user: order.customer, title: 'Order ready', body: `Order ${order.code} is packed and awaiting pickup.`,
    });
  }

  res.json({ success: true, message: `Order marked as ${status.replace(/_/g, ' ')}.`, data: { order } });
}

// FARMER: orders for my farm
export async function farmerOrders(req, res) {
  const items = await Order.find({ 'items.farmer': req.user._id }).sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: { items } });
}

// DELIVERY: claim a ready order
export async function claimDelivery(req, res) {
  const order = await Order.findOne({ _id: req.params.id, status: 'ready_for_pickup' });
  if (!order) return res.status(404).json({ success: false, message: 'No order ready for pickup with that ID.' });
  if (order.deliveryPartner && String(order.deliveryPartner) !== String(req.user._id)) {
    return res.status(409).json({ success: false, message: 'Another partner already holds this assignment.' });
  }
  order.deliveryPartner = req.user._id;
  order.status = 'delivery_assigned';
  order.statusHistory.push({ status: 'delivery_assigned', at: new Date(), by: req.user._id });
  await order.save();
  res.json({ success: true, message: 'Assignment accepted.', data: { order } });
}

// DELIVERY: advance status; final step requires the customer OTP (hashed here)
export async function deliveryUpdate(req, res) {
  const { status, otp, failureReason } = req.body;
  const allowed = ['picked_up', 'out_for_delivery', 'delivered', 'delivery_failed'];
  if (!allowed.includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid delivery status.' });
  }
  const order = await Order.findOne({ _id: req.params.id, deliveryPartner: req.user._id });
  if (!order) return res.status(404).json({ success: false, message: 'This order is not assigned to you.' });
  if (!Order.canTransition(order.status, status)) {
    return res.status(400).json({ success: false, message: `Cannot move an order from "${order.status}" to "${status}".` });
  }
  if (status === 'delivered') {
    if (!otp) return res.status(400).json({ success: false, message: 'The customer OTP is required to confirm delivery.' });
    if (order.deliveryOtpExpires && order.deliveryOtpExpires < new Date()) {
      return res.status(400).json({ success: false, message: 'This OTP has expired – contact support.' });
    }
    if (order.deliveryOtpHash !== hashCode(otp)) {
      return res.status(400).json({ success: false, message: 'Invalid OTP. Ask the customer for the 4-digit code in their app.' });
    }
    order.paymentStatus = order.paymentMethod === 'cod' ? 'paid' : order.paymentStatus;
  }

  order.status = status;
  if (status === 'delivery_failed') order.cancellationReason = failureReason || 'Delivery failed';
  order.statusHistory.push({ status, at: new Date(), note: failureReason, by: req.user._id });
  await order.save();

  await Notification.create({
    user: order.customer, title: `Order ${order.code} update`,
    body: status === 'delivered' ? 'Your delivery is complete. Enjoy your fresh produce!' : `Status: ${status.replace(/_/g, ' ')}.`,
    link: '/customer/orders',
  });

  res.json({ success: true, message: `Status updated to ${status.replace(/_/g, ' ')}.`, data: { order: { ...order.toObject(), deliveryOtpHash: undefined } } });
}

// DELIVERY: my assignments
export async function deliveryAssignments(req, res) {
  const items = await Order.find({
    deliveryPartner: req.user._id,
    status: { $in: ['delivery_assigned', 'picked_up', 'out_for_delivery'] },
  }).sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: { items } });
}

export async function deliveryAvailable(req, res) {
  const items = await Order.find({ status: 'ready_for_pickup', deliveryPartner: null }).sort({ createdAt: 1 }).lean();
  res.json({ success: true, data: { items } });
}
