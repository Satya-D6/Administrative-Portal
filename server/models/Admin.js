import mongoose from 'mongoose';

const adminSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  department: {
    type: String,
    enum: [
      'Certificate',
      'Exam Cell',
      'Scholarship',
      'Hostel',
      'Placement',
      'Transport',
      'IT Support',
      'Finance'
    ],
    required: true,
  },
  role: { type: String, default: 'admin' },
  isActive: { type: Boolean, default: true },
  lastLogin: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Admin', adminSchema);
