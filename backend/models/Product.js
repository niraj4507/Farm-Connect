import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    category: { type: String, required: true, index: true },
    subcategory: String,
    description: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    unit: { type: String, enum: ['kg', 'gram', 'litre', 'dozen', 'piece', 'packet', 'sack'], default: 'kg' },
    stock: { type: Number, required: true, min: 0, default: 0 },
    images: [{ type: String }],
    province: String,
    district: String,
    municipality: String,
    harvestDate: Date,
    organic: { type: Boolean, default: false },
    featured: { type: Boolean, default: false },
    bestseller: { type: Boolean, default: false },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending', index: true },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    deletedAt: Date, // soft deletion keeps order history intact
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text' });
productSchema.index({ category: 1, status: 1, price: 1 });

export default mongoose.model('Product', productSchema);
