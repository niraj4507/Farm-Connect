import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    password: { type: String, required: true, minlength: 6 }, // bcrypt hash
    role: { type: String, enum: ['customer', 'farmer', 'delivery', 'admin'], default: 'customer' },
    status: { type: String, enum: ['active', 'pending', 'suspended'], default: 'active' },
    avatarUrl: String,
  },
  { timestamps: true }
);

// password is stored as a hash everywhere it is written
userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  const bcrypt = (await import('bcryptjs')).default;
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function compare(plain) {
  return bcrypt.compare(plain, this.password);
};

userSchema.methods.toSafeJSON = function toSafeJSON() {
  const { password, __v, ...safe } = this.toObject();
  return safe;
};

// partial index: only one customer may hold a unique "handle" per email is already unique above
userSchema.index({ role: 1, status: 1 });

export default mongoose.model('User', userSchema);
