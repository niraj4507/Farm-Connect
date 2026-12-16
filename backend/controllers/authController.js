import User from '../models/User.js';
import FarmerProfile from '../models/FarmerProfile.js';
import DeliveryProfile from '../models/DeliveryProfile.js';
import Notification from '../models/Notification.js';
import { signToken } from '../middleware/auth.js';

const bad = (res, msg, code = 400) => res.status(code).json({ success: false, message: msg });

export async function register(req, res) {
  const { name, email, phone, password, role = 'customer', farmName, farmDescription, province, district, municipality, vehicleType, vehicleNumber } = req.body;

  if (!name || !email || !phone || !password) return bad(res, 'Name, email, phone and password are required.');
  if (String(password).length < 6) return bad(res, 'Password must be at least 6 characters.');
  if (!['customer', 'farmer', 'delivery'].includes(role)) return bad(res, 'Invalid role.');

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) return bad(res, 'An account with this email already exists.', 409);

  const user = await User.create({
    name, email, phone, password, role,
    // farmers & delivery partners stay pending until an admin approves them
    status: role === 'customer' ? 'active' : 'pending',
  });

  if (role === 'farmer') {
    await FarmerProfile.create({
      user: user._id, farmName: farmName || `${name}'s Farm`, farmDescription,
      location: { province, district, municipality }, idDocument: req.body.idDocument,
    });
  }
  if (role === 'delivery') {
    await DeliveryProfile.create({
      user: user._id, vehicleType, vehicleNumber, licenceDocument: req.body.licenceDocument,
      location: { province, district, municipality },
    });
  }
  await Notification.create({
    user: user._id,
    title: role === 'customer' ? 'Welcome to FarmConnect!' : 'Application received',
    body: role === 'customer'
      ? 'Your account is ready. Start shopping fresh produce from Nepali farms.'
      : 'An administrator will verify your documents shortly. You will be notified once approved.',
  });

  const safe = user.toSafeJSON();
  res.status(201).json({
    success: true,
    message: role === 'customer' ? 'Account created successfully.' : 'Application submitted – awaiting admin approval.',
    data: { user: safe, token: user.status === 'active' ? signToken(user) : null },
  });
}

export async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) return bad(res, 'Email and password are required.');

  const user = await User.findOne({ email: String(email).toLowerCase() });
  if (!user || !(await user.comparePassword(password))) {
    return bad(res, 'Incorrect email or password.', 401);
  }
  if (user.status === 'pending') return bad(res, 'Your account is awaiting admin approval.', 403);
  if (user.status === 'suspended') return bad(res, 'This account has been suspended. Contact support.', 403);

  const safe = user.toSafeJSON();
  res.json({ success: true, message: `Welcome back, ${user.name.split(' ')[0]}!`, data: { user: safe, token: signToken(user) } });
}

export async function me(req, res) {
  res.json({ success: true, data: { user: req.user } });
}
