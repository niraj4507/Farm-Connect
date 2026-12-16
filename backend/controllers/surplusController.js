import SurplusListing from '../models/SurplusListing.js';
import Product from '../models/Product.js';

// anyone (incl. logged-out visitors) can browse active rescue deals
export async function listActive(_req, res) {
  const items = await SurplusListing.find({
    status: 'active',
    deadline: { $gt: new Date() },
    $expr: { $lt: ['$soldQuantity', '$quantity'] },
  })
    .populate('farmer', 'name avatarUrl')
    .sort({ deadline: 1 })
    .lean();
  res.json({ success: true, data: { items: items.map(mapFarmer) } });
}

export async function getListing(req, res) {
  const item = await SurplusListing.findById(req.params.id).populate('farmer', 'name avatarUrl').lean();
  if (!item) return res.status(404).json({ success: false, message: 'Listing not found.' });
  res.json({ success: true, data: { listing: mapFarmer(item) } });
}

// FARMER: publish a rescue deal; discount must land inside the suggested band
export async function createListing(req, res) {
  const { productId, quantity, deadline, discountedPrice } = req.body;
  const product = await Product.findOne({ _id: productId, farmer: req.user._id, deletedAt: null });
  if (!product) return res.status(404).json({ success: false, message: 'Product not found or not yours.' });

  const qty = Math.max(1, Math.floor(Number(quantity)));
  if (product.stock < qty) return res.status(400).json({ success: false, message: 'Not enough stock for that quantity.' });

  const deadlineDate = new Date(deadline);
  if (Number.isNaN(deadlineDate.getTime()) || deadlineDate <= new Date()) {
    return res.status(400).json({ success: false, message: 'Deadline must be a future date and time.' });
  }
  const price = Number(discountedPrice);
  if (!(price > 0) || price >= product.price) {
    return res.status(400).json({ success: false, message: 'Discounted price must be above zero and below the normal price.' });
  }

  const listing = await SurplusListing.create({
    farmer: req.user._id,
    product: product._id,
    title: req.body.title || product.name,
    description: req.body.description || product.description,
    image: product.images?.[0] || '',
    unit: product.unit,
    originalPrice: product.price,
    discountedPrice: price,
    discountPercent: Math.round(((product.price - price) / product.price) * 100),
    quantity: qty,
    deadline: deadlineDate,
    location: { province: product.province, district: product.district, municipality: product.municipality },
  });
  res.status(201).json({ success: true, message: 'Harvest Rescue listing published.', data: { listing } });
}

// FARMER: my listings
export async function myListings(req, res) {
  const items = await SurplusListing.find({ farmer: req.user._id }).sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: { items } });
}

function mapFarmer(l) {
  return { ...l, farmerName: l.farmer?.name, farmerAvatar: l.farmer?.avatarUrl, farmer: l.farmer?._id };
}
