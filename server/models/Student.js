import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phoneNumber: { type: String, required: true },
  studentId: { type: String, unique: true, required: true },
  department: { type: String },
  semester: { type: Number },
  documents: [
    {
      type: String,
      name: String,
      url: String,
      uploadedAt: Date,
    },
  ],
  serviceNowId: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Student', studentSchema);
