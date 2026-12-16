import mongoose from 'mongoose';

const deliveryProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    vehicleType: { type: String, enum: ['bicycle', 'motorcycle', 'scooter', 'tempo', 'truck'], default: 'motorcycle' },
    vehicleNumber: { type: String, default: '' },
    licenceDocument: String,
    location: {
      province: String,
      district: String,
      municipality: String,
    },
    verified: { type: Boolean, default: false },
    completedDeliveries: { type: Number, default: 0 },
    totalEarnings: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('DeliveryProfile', deliveryProfileSchema);
