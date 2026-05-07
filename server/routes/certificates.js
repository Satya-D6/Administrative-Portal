import express from 'express';
import { PDFDocument, rgb } from 'pdf-lib';
import Certificate from '../models/Certificate.js';
import Task from '../models/Task.js';
import crypto from 'crypto';

const router = express.Router();

// Generate certificate
router.post('/generate/:taskId', async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId).populate('studentId');
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const verificationId = crypto.randomBytes(8).toString('hex').toUpperCase();

    const certificate = new Certificate({
      taskId: task._id,
      studentId: task.studentId._id,
      studentName: task.studentName,
      certificateType: task.requestType,
      verificationId,
      status: 'Generated',
    });

    await certificate.save();

    res.json({
      message: 'Certificate generated',
      certificate,
      verificationId,
    });
  } catch (error) {
    res.status(500).json({ message: 'Certificate generation failed', error: error.message });
  }
});

// Get certificate details
router.get('/:certificateId', async (req, res) => {
  try {
    const certificate = await Certificate.findById(req.params.certificateId)
      .populate('taskId')
      .populate('studentId')
      .populate('issuedBy');

    if (!certificate) {
      return res.status(404).json({ message: 'Certificate not found' });
    }

    res.json(certificate);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching certificate', error: error.message });
  }
});

// Approve certificate
router.put('/:certificateId/approve', async (req, res) => {
  try {
    const { adminId, comments } = req.body;

    const certificate = await Certificate.findByIdAndUpdate(
      req.params.certificateId,
      {
        status: 'Approved',
        issuedBy: adminId,
        issuedAt: new Date(),
      },
      { new: true }
    );

    certificate.auditLog.push({
      action: 'Certificate approved',
      timestamp: new Date(),
    });

    await certificate.save();

    res.json({ message: 'Certificate approved', certificate });
  } catch (error) {
    res.status(500).json({ message: 'Approval failed', error: error.message });
  }
});

// Reject certificate
router.put('/:certificateId/reject', async (req, res) => {
  try {
    const { adminId, reason } = req.body;

    const certificate = await Certificate.findByIdAndUpdate(
      req.params.certificateId,
      { status: 'Rejected' },
      { new: true }
    );

    certificate.auditLog.push({
      action: `Certificate rejected: ${reason}`,
      timestamp: new Date(),
    });

    await certificate.save();

    res.json({ message: 'Certificate rejected', certificate });
  } catch (error) {
    res.status(500).json({ message: 'Rejection failed', error: error.message });
  }
});

// Mark as delivered
router.put('/:certificateId/deliver', async (req, res) => {
  try {
    const certificate = await Certificate.findByIdAndUpdate(
      req.params.certificateId,
      { status: 'Delivered' },
      { new: true }
    );

    certificate.auditLog.push({
      action: 'Certificate delivered to student',
      timestamp: new Date(),
    });

    await certificate.save();

    res.json({ message: 'Certificate marked as delivered', certificate });
  } catch (error) {
    res.status(500).json({ message: 'Delivery update failed', error: error.message });
  }
});

export default router;
