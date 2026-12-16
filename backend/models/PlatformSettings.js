import mongoose from 'mongoose';

const platformSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, default: 'global' },
    commissionPercent: { type: Number, default: 10 },
    codEnabled: { type: Boolean, default: true },
    minOrderValue: { type: Number, default: 200 },
    deliveryBaseCharge: { type: Number, default: 120 },
    supportPhone: { type: String, default: '9801-000-000' },
    supportEmail: { type: String, default: 'namaste@farmconnect.com.np' },
  },
  { timestamps: true }
);

export default mongoose.model('PlatformSettings', platformSettingsSchema);
