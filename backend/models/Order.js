import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name: String,
    image: String,
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
    unit: String,
    farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    farmerName: String,
  },
  { _id: false }
);

const historyEntrySchema = new mongoose.Schema(
  {
    status: String,
    at: { type: Date, default: Date.now },
    note: String,
    by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    code: { type: String, unique: true, index: true },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    customerName: String,
    customerPhone: String,
    items: { type: [orderItemSchema], required: true },
    address: {
      fullName: String,
      phone: String,
      province: String,
      district: String,
      municipality: String,
      ward: Number,
      street: String,
    },
    subtotal: { type: Number, required: true },
    deliveryCharge: { type: Number, default: 0 },
    total: { type: Number, required: true },
    paymentMethod: { type: String, enum: ['cod', 'esewa', 'khalti', 'bank'], default: 'cod' },
    paymentStatus: { type: String, enum: ['unpaid', 'paid', 'refunded'], default: 'unpaid' },
    status: {
      type: String,
      enum: [
        'pending_payment', 'confirmed', 'accepted', 'preparing', 'ready_for_pickup',
        'delivery_assigned', 'picked_up', 'out_for_delivery', 'delivered',
        'cancelled', 'rejected', 'delivery_failed', 'refund_initiated', 'refunded',
      ],
      default: 'pending_payment',
      index: true,
    },
    statusHistory: [historyEntrySchema],
    deliveryPartner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    deliveryOtpHash: String, // hashed, 4-digit, verified by the backend only
    deliveryOtpExpires: Date,
    cancellationReason: String,
    rejectionReason: String,
  },
  { timestamps: true }
);

// valid transitions guard – used by the order controller
orderSchema.statics.canTransition = (from, to) => {
  const map = {
    pending_payment: ['confirmed', 'cancelled'],
    confirmed: ['accepted', 'rejected', 'cancelled'],
    accepted: ['preparing', 'cancelled'],
    preparing: ['ready_for_pickup', 'cancelled'],
    ready_for_pickup: ['delivery_assigned'],
    delivery_assigned: ['picked_up'],
    picked_up: ['out_for_delivery', 'delivery_failed'],
    out_for_delivery: ['delivered', 'delivery_failed'],
    delivery_failed: ['refund_initiated', 'delivery_assigned'],
    refund_initiated: ['refunded'],
  };
  return (map[from] || []).includes(to);
};

export default mongoose.model('Order', orderSchema);
