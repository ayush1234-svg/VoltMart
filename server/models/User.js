import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  _id: { type: String },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, index: true },
  password: { type: String },
  googleId: { type: String, index: true },
  avatar: String,
  phone: String,
  address: {
    line1: String, line2: String, city: String, state: String, pincode: String, country: { type: String, default: 'India' },
  },
  role: { type: String, enum: ['customer', 'admin'], default: 'customer' },
  status: { type: String, enum: ['Active','Inactive','VIP'], default: 'Active' },
}, { timestamps: true, _id: false });

export const User = mongoose.models.User || mongoose.model('User', UserSchema);
