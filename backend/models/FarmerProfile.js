import mongoose from 'mongoose';

const farmerProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    farmName: { type: String, required: true },
    farmDescription: { type: String, default: '' },
    location: {
      province: String,
      district: String,
      municipality: String,
      ward: Number,
    },
    // GeoJSON Point for nearby-farmer queries (requires a replica set for $geoNear)
    coordinates: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [84.124, 28.3949] }, // [lng, lat]
    },
    verified: { type: Boolean, default: false },
    idDocument: String,
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    totalSales: { type: Number, default: 0 },
  },
  { timestamps: true }
);

farmerProfileSchema.index({ coordinates: '2dsphere' });

export default mongoose.model('FarmerProfile', farmerProfileSchema);
