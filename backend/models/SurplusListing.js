import mongoose from 'mongoose';

const surplusListingSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    productName: { type: String, required: true },
    farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    images: [String],
    category: String,
    description: { type: String, default: '' },
    quantity: { type: Number, required: true, min: 0 },
    soldQuantity: { type: Number, default: 0 },
    unit: { type: String, default: 'kg' },
    originalPrice: { type: Number, required: true, min: 0 },
    discountedPrice: { type: Number, required: true, min: 0 },
    deadline: { type: Date, required: true, index: true },
    pickupAvailable: { type: Boolean, default: true },
    deliveryAvailable: { type: Boolean, default: true },
    rescueBasketEligible: { type: Boolean, default: true },
    province: String,
    district: String,
    municipality: String,
    status: { type: String, enum: ['active', 'expired', 'sold_out'], default: 'active' },
  },
  { timestamps: true }
);

// partial index for the customer-facing query: only unexpired, active listings
surplusListingSchema.index({ status: 1, deadline: 1 });

export default mongoose.model('SurplusListing', surplusListingSchema);
