 
import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../models/User.js';
import FarmerProfile from '../models/FarmerProfile.js';
import DeliveryProfile from '../models/DeliveryProfile.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import SurplusListing from '../models/SurplusListing.js';
import PlatformSettings from '../models/PlatformSettings.js';
import Review from '../models/Review.js';
import { connectDB } from '../config/database.js';

const provinces = {
  koshi: 'Koshi',
  madhesh: 'Madhesh',
  bagmati: 'Bagmati',
  gandaki: 'Gandaki',
  lumbini: 'Lumbini',
  karnali: 'Karnali',
  sudurpashchim: 'Sudurpashchim',
};

async function upsertUser(data) {
  const existing = await User.findOne({ email: data.email });
  if (existing) {
    Object.assign(existing, { ...data, password: data.password });
    await existing.save();
    return existing;
  }
  return User.create(data);
}

async function run() {
  await connectDB();
  console.log('Seeding FarmConnect demo data...');

  await PlatformSettings.findOneAndUpdate({}, {}, { upsert: true, setDefaultsOnInsert: true });

  // categories
  const categoryNames = [
    'Vegetables', 'Fruits', 'Grains & Cereals', 'Dairy', 'Herbs & Spices',
    'Honey', 'Tea & Coffee', 'Pulses & Beans', 'Pickles & Achar', 'Ghee & Oils',
    'Nursery & Plants', 'Dry Fruits & Nuts',
  ];
  await Category.deleteMany({});
  await Category.insertMany(categoryNames.map((name) => ({ name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-') })));

  // Demo customer, farmer and delivery accounts use password123. Admin credentials
  // are read from ADMIN_EMAIL and ADMIN_PASSWORD.
  const admin = await upsertUser({
    name: 'FarmConnect Admin',
    email: process.env.ADMIN_EMAIL?.trim() || 'admin@farmconnect.com',
    phone: '9801000001',
    password: process.env.ADMIN_PASSWORD || 'password123',
    role: 'admin',
    status: 'active',
  });
  const anjali = await upsertUser({
    name: 'Anjali Sharma', email: 'anjali@example.com', phone: '9841234567',
    password: 'password123', role: 'customer', status: 'active',
  });
  const rita = await upsertUser({
    name: 'Rita Gurung', email: 'farmer@farmconnect.com', phone: '9846000011',
    password: 'password123', role: 'farmer', status: 'active',
  });
  const hari = await upsertUser({
    name: 'Hari Bahadur Thapa', email: 'hari.farmer@farmconnect.com', phone: '9846000012',
    password: 'password123', role: 'farmer', status: 'active',
  });
  const sita = await upsertUser({
    name: 'Sita Adhikari', email: 'sita.farmer@farmconnect.com', phone: '9846000013',
    password: 'password123', role: 'farmer', status: 'active',
  });
  const bikash = await upsertUser({
    name: 'Bikash Tamang', email: 'delivery@farmconnect.com', phone: '9802000011',
    password: 'password123', role: 'delivery', status: 'active',
  });
  const pendingFarmer = await upsertUser({
    name: 'Gopal Rai (pending)', email: 'pending.farmer@farmconnect.com', phone: '9846000014',
    password: 'password123', role: 'farmer', status: 'pending',
  });

  const farmerDefs = [
    { user: rita, farmName: 'Himalayan Fresh Farm', province: 'Bagmati', district: 'Kathmandu', municipality: 'Budanilkantha', verified: true, rating: 4.8 },
    { user: hari, farmName: 'Thapa Organic Terrace', province: 'Gandaki', district: 'Kaski', municipality: 'Pokhara', verified: true, rating: 4.6 },
    { user: sita, farmName: 'Sita Greens Chitwan', province: 'Bagmati', district: 'Chitwan', municipality: 'Bharatpur', verified: true, rating: 4.7 },
    { user: pendingFarmer, farmName: 'Rai Highland Produce', province: 'Koshi', district: 'Ilam', municipality: 'Ilam', verified: false, rating: 0 },
  ];

  for (const def of farmerDefs) {
    const existing = await FarmerProfile.findOne({ user: def.user._id });
    const payload = {
      user: def.user._id, farmName: def.farmName,
      farmDescription: `${def.farmName} grows fresh produce in ${def.district}, ${def.province} province.`,
      location: { province: def.province, district: def.district, municipality: def.municipality },
      verified: def.verified, rating: def.rating, reviewCount: def.verified ? 24 : 0,
      deliveryAvailable: true, pickupAvailable: true,
    };
    if (existing) { Object.assign(existing, payload); await existing.save(); }
    else await FarmerProfile.create(payload);
  }

  const existingDelivery = await DeliveryProfile.findOne({ user: bikash._id });
  const deliveryPayload = {
    user: bikash._id, vehicleType: 'motorcycle', vehicleNumber: 'BA 2 PA 1234',
    verified: true, rating: 4.5, reviewCount: 40,
    location: { province: 'Bagmati', district: 'Kathmandu', municipality: 'Kathmandu' },
  };
  if (existingDelivery) { Object.assign(existingDelivery, deliveryPayload); await existingDelivery.save(); }
  else await DeliveryProfile.create(deliveryPayload);

  // products (only verified farmers)
  const img = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`;
  const productDefs = [
    { name: 'Fresh Tomatoes', category: 'Vegetables', price: 80, unit: 'kg', stock: 120, farmer: rita, province: 'Bagmati', district: 'Kathmandu', municipality: 'Budanilkantha', image: img(533280), rating: 4.6, featured: true },
    { name: 'Organic Spinach', category: 'Vegetables', price: 60, unit: 'bundle', stock: 60, farmer: rita, province: 'Bagmati', district: 'Kathmandu', municipality: 'Budanilkantha', image: img(2325843), organic: true, rating: 4.7 },
    { name: 'Local Cauliflower', category: 'Vegetables', price: 90, unit: 'kg', stock: 45, farmer: sita, province: 'Bagmati', district: 'Chitwan', municipality: 'Bharatpur', image: img(533342), rating: 4.4 },
    { name: 'Farm Carrots', category: 'Vegetables', price: 70, unit: 'kg', stock: 80, farmer: sita, province: 'Bagmati', district: 'Chitwan', municipality: 'Bharatpur', image: img(1435904), rating: 4.5 },
    { name: 'Kalo Dal (Black Lentils)', category: 'Pulses & Beans', price: 320, unit: 'kg', stock: 100, farmer: hari, province: 'Gandaki', district: 'Kaski', municipality: 'Pokhara', image: img(419846), rating: 4.8, featured: true },
    { name: 'Himalayan Red Rice', category: 'Grains & Cereals', price: 240, unit: 'kg', stock: 150, farmer: hari, province: 'Gandaki', district: 'Kaski', municipality: 'Pokhara', image: img(66157), rating: 4.7 },
    { name: 'Fresh Cow Milk (1L)', category: 'Dairy', price: 120, unit: 'litre', stock: 40, farmer: sita, province: 'Bagmati', district: 'Chitwan', municipality: 'Bharatpur', image: img(2434375), rating: 4.6 },
    { name: 'Home-made Curd (500g)', category: 'Dairy', price: 150, unit: 'piece', stock: 30, farmer: sita, province: 'Bagmati', district: 'Chitwan', municipality: 'Bharatpur', image: img(373883), rating: 4.5 },
    { name: 'Wild Forest Honey', category: 'Honey', price: 850, unit: 'kg', stock: 25, farmer: hari, province: 'Gandaki', district: 'Kaski', municipality: 'Pokhara', image: img(1638274), organic: true, rating: 4.9, featured: true },
    { name: 'Ilam Tea Leaves (First Flush)', category: 'Tea & Coffee', price: 600, unit: 'kg', stock: 35, farmer: rita, province: 'Bagmati', district: 'Kathmandu', municipality: 'Budanilkantha', image: img(39347), rating: 4.8 },
    { name: 'Fresh Ginger', category: 'Herbs & Spices', price: 180, unit: 'kg', stock: 70, farmer: hari, province: 'Gandaki', district: 'Kaski', municipality: 'Pokhara', image: img(111718), rating: 4.4 },
    { name: 'Green Chilli', category: 'Vegetables', price: 140, unit: 'kg', stock: 55, farmer: sita, province: 'Bagmati', district: 'Chitwan', municipality: 'Bharatpur', image: img(1585030), rating: 4.3 },
    { name: 'Timur (Sichuan Pepper)', category: 'Herbs & Spices', price: 950, unit: 'kg', stock: 12, farmer: hari, province: 'Gandaki', district: 'Kaski', municipality: 'Pokhara', image: img(1340116), organic: true, rating: 4.8 },
    { name: 'Buffalo Ghee (500g)', category: 'Ghee & Oils', price: 1150, unit: 'piece', stock: 20, farmer: sita, province: 'Bagmati', district: 'Chitwan', municipality: 'Bharatpur', image: img(4109944), rating: 4.9, featured: true },
    { name: 'Mustard Seed Oil (1L)', category: 'Ghee & Oils', price: 420, unit: 'litre', stock: 48, farmer: rita, province: 'Bagmati', district: 'Kathmandu', municipality: 'Budanilkantha', image: img(4109946), rating: 4.5 },
    { name: 'Seasonal Mango (Malbhog)', category: 'Fruits', price: 200, unit: 'kg', stock: 90, farmer: sita, province: 'Bagmati', district: 'Chitwan', municipality: 'Bharatpur', image: img(2316466), rating: 4.6 },
    { name: 'Sweet Orange (Suntala)', category: 'Fruits', price: 160, unit: 'kg', stock: 75, farmer: hari, province: 'Gandaki', district: 'Kaski', municipality: 'Pokhara', image: img(161559), rating: 4.5 },
    { name: 'Fresh Okra (Bhindi)', category: 'Vegetables', price: 110, unit: 'kg', stock: 40, farmer: rita, province: 'Bagmati', district: 'Kathmandu', municipality: 'Budanilkantha', image: img(533344), rating: 4.2 },
    { name: 'Radish (Mula)', category: 'Vegetables', price: 50, unit: 'kg', stock: 65, farmer: sita, province: 'Bagmati', district: 'Chitwan', municipality: 'Bharatpur', image: img(533360), rating: 4.1 },
    { name: 'Cowpea (Bodi)', category: 'Pulses & Beans', price: 260, unit: 'kg', stock: 80, farmer: hari, province: 'Gandaki', district: 'Kaski', municipality: 'Pokhara', image: img(583639), rating: 4.6 },
    { name: 'Cardamom (Alaichi)', category: 'Herbs & Spices', price: 2200, unit: 'kg', stock: 8, farmer: hari, province: 'Gandaki', district: 'Kaski', municipality: 'Pokhara', image: img(1340120), organic: true, rating: 4.9 },
    { name: 'Mixture of Fresh Greens', category: 'Vegetables', price: 95, unit: 'bundle', stock: 50, farmer: rita, province: 'Bagmati', district: 'Kathmandu', municipality: 'Budanilkantha', image: img(1300972), rating: 4.4 },
    { name: 'Walnut Kernels', category: 'Dry Fruits & Nuts', price: 1600, unit: 'kg', stock: 15, farmer: rita, province: 'Bagmati', district: 'Kathmandu', municipality: 'Budanilkantha', image: img(3857554), rating: 4.7 },
    { name: 'Chyawanprash Herb Mix', category: 'Herbs & Spices', price: 780, unit: 'piece', stock: 22, farmer: hari, province: 'Gandaki', district: 'Kaski', municipality: 'Pokhara', image: img(419855), rating: 4.3 },
  ];

  await Product.deleteMany({});
  const products = await Product.insertMany(productDefs.map((p) => ({
    ...p, farmer: p.farmer._id, images: [p.image], status: 'approved', reviewCount: Math.floor(Math.random() * 40) + 5,
  })));
  console.log(`Seeded ${products.length} products.`);

  // Harvest Rescue listings
  const rescue = products.filter((p) => ['Fresh Tomatoes', 'Seasonal Mango (Malbhog)', 'Fresh Okra (Bhindi)', 'Radish (Mula)', 'Farm Carrots', 'Green Chilli'].includes(p.name));
  await SurplusListing.deleteMany({});
  await SurplusListing.insertMany(rescue.map((p, i) => {
    const discount = [25, 30, 22, 35, 28, 20][i];
    const discountedPrice = Math.round(p.price * (1 - discount / 100));
    const hours = [18, 8, 30, 5, 46, 60][i];
    return {
      farmer: p.farmer, product: p._id, title: p.name,
      description: `${p.name} harvested in bulk — grab it before it spoils!`,
      image: p.images[0], unit: p.unit, originalPrice: p.price,
      discountedPrice, discountPercent: discount, quantity: [80, 120, 60, 90, 70, 50][i],
      deadline: new Date(Date.now() + hours * 3600 * 1000),
      location: { province: p.province, district: p.district, municipality: p.municipality },
      status: 'active',
    };
  }));
  console.log('Seeded Harvest Rescue listings.');

  await Review.deleteMany({});
  await Review.insertMany([
    { product: products[0]._id, customer: anjali._id, rating: 5, comment: 'Tomatoes arrived fresh and firm — perfect for achar.' },
    { product: products[8]._id, customer: anjali._id, rating: 5, comment: 'Best wild honey I have tasted in Kathmandu.' },
    { product: products[4]._id, customer: anjali._id, rating: 4, comment: 'Great dal, a little packaging dust otherwise perfect.' },
  ]);

  console.log('\nDemo accounts (customer/farmer/delivery password: password123):');
  console.log('  customer  → anjali@example.com');
  console.log('  farmer    → farmer@farmconnect.com');
  console.log(`  admin     → ${process.env.ADMIN_EMAIL?.trim() || 'admin@farmconnect.com'} (ADMIN_PASSWORD)`);
  console.log('  delivery  → delivery@farmconnect.com');

  await mongoose.disconnect();
  console.log('Seed complete.');
  process.exit(0);
}

run().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
