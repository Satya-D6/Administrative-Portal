import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema({
  taskId: { type: mongoose.Schema.Types.ObjectId, ref: 'Task', required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  studentName: { type: String, required: true },
  certificateType: { type: String, required: true },
  generatedAt: { type: Date, default: Date.now },
  issuedAt: { type: Date },
  expiresAt: { type: Date },
  verificationId: { type: String, unique: true },
  pdfUrl: { type: String },
  status: {
    type: String,
    enum: ['Generated', 'Pending Approval', 'Approved', 'Rejected', 'Delivered'],
    default: 'Generated',
  },
  digitalSignature: { type: String },
  issuedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  isConfidential: { type: Boolean, default: false },
  auditLog: [
    {
      action: String,
      timestamp: { type: Date, default: Date.now },
    },
  ],
});

export default mongoose.model('Certificate', certificateSchema);
