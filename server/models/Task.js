import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  studentName: { type: String, required: true },
  studentEmail: { type: String, required: true },
  requestType: {
    type: String,
    enum: [
      'Certificate Generation',
      'Exam Result',
      'Scholarship Application',
      'Hostel Allocation',
      'Placement Support',
      'Transport Pass',
      'IT Support',
      'Financial Aid'
    ],
    required: true,
  },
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
  priority: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Medium' },
  status: {
    type: String,
    enum: [
      'Assigned',
      'Ongoing',
      'Pending Review',
      'Approved',
      'Rejected',
      'Completed'
    ],
    default: 'Assigned',
  },
  description: { type: String, required: true },
  documents: [
    {
      name: String,
      url: String,
      uploadedAt: Date,
    },
  ],
  aiAnalysis: {
    requiredDocuments: [String],
    missingInformation: [String],
    complexity: { type: Number, min: 1, max: 10 },
    riskLevel: String,
    recommendations: [String],
  },
  approvalWorkflow: [
    {
      step: String,
      status: String,
      approvedBy: mongoose.Schema.Types.ObjectId,
      approvedAt: Date,
      comments: String,
    },
  ],
  assignedAdmin: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  submissionDate: { type: Date, default: Date.now },
  deadline: { type: Date },
  completedAt: { type: Date },
  serviceNowTicketId: { type: String },
  auditTrail: [
    {
      action: String,
      performedBy: String,
      timestamp: { type: Date, default: Date.now },
      details: String,
    },
  ],
});

export default mongoose.model('Task', taskSchema);
