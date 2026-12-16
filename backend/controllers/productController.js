import Product from '../models/Product.js';

const PER_PAGE = 12;

export async function listProducts(req, res) {
  const { q, category, province, district, maxPrice, inStock, sort = 'latest', page = 1 } = req.query;

  const filter = { status: 'approved', deletedAt: null };
  if (q) filter.$text = { $search: String(q) };
  if (category) filter.category = String(category);
  if (province) filter.province = String(province);
  if (district) filter.district = String(district);
  if (maxPrice) filter.price = { $lte: Number(maxPrice) };
  if (inStock === '1') filter.stock = { $gt: 0 };

  const sortMap = {
    price_asc: { price: 1 },
    price_desc: { price: -1 },
    rating: { rating: -1 },
    popular: { reviewCount: -1 },
    latest: { createdAt: -1 },
  };

  const pageNum = Math.max(1, Number(page) || 1);
  const [items, total] = await Promise.all([
    Product.find(filter)
      .sort(sortMap[sort] || sortMap.latest)
      .skip((pageNum - 1) * PER_PAGE)
      .limit(PER_PAGE)
      .populate('farmer', 'name avatarUrl')
      .lean(),
    Product.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: {
      items: items.map((p) => ({
        ...p,
        farmerName: p.farmer?.name,
        farmerAvatar: p.farmer?.avatarUrl,
        farmer: p.farmer?._id,
      })),
      total,
      page: pageNum,
      pages: Math.ceil(total / PER_PAGE),
    },
  });
}

export async function getProduct(req, res) {
  const product = await Product.findOne({ _id: req.params.id, deletedAt: null }).populate('farmer', 'name avatarUrl').lean();
  if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
  res.json({ success: true, data: { product } });
}

// FARMER: create product -> goes to admin moderation queue
export async function createProduct(req, res) {
  const { name, category, description, price, unit, stock, images, harvestDate, organic, subcategory } = req.body;
  if (!name || price == null || stock == null) {
    return res.status(400).json({ success: false, message: 'Name, price and stock are required.' });
  }
  const product = await Product.create({
    name, category, description, price, unit, stock, images: images || [],
    harvestDate, organic, subcategory,
    farmer: req.user._id,
    province: req.body.province, district: req.body.district, municipality: req.body.municipality,
    status: 'pending',
  });
  res.status(201).json({ success: true, message: 'Product submitted for admin approval.', data: { product } });
}

// FARMER: update own product (price/stock/description) - approved stays approved
export async function updateProduct(req, res) {
  const allowed = ['name', 'description', 'price', 'unit', 'stock', 'images', 'harvestDate', 'organic'];
  const updates = {};
  for (const k of allowed) if (req.body[k] !== undefined) updates[k] = req.body[k];

  const product = await Product.findOneAndUpdate(
    { _id: req.params.id, farmer: req.user._id, deletedAt: null },
    updates,
    { new: true }
  );
  if (!product) return res.status(404).json({ success: false, message: 'Product not found or not yours.' });
  res.json({ success: true, message: 'Product updated.', data: { product } });
}

// FARMER: soft-delete own product
export async function deleteProduct(req, res) {
  const product = await Product.findOneAndUpdate(
    { _id: req.params.id, farmer: req.user._id, deletedAt: null },
    { deletedAt: new Date() },
    { new: true }
  );
  if (!product) return res.status(404).json({ success: false, message: 'Product not found or not yours.' });
  res.json({ success: true, message: 'Product removed.' });
}

// FARMER: my products incl. pending/rejected
export async function myProducts(req, res) {
  const items = await Product.find({ farmer: req.user._id, deletedAt: null }).sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: { items } });
}
