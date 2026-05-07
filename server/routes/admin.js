import express from 'express';
import Task from '../models/Task.js';
import Admin from '../models/Admin.js';

const router = express.Router();

// Get admin dashboard stats
router.get('/dashboard/:adminId', async (req, res) => {
  try {
    const { adminId } = req.params;
    const admin = await Admin.findById(adminId);

    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    const assignedTasks = await Task.countDocuments({
      department: admin.department,
      status: 'Assigned',
    });

    const ongoingTasks = await Task.countDocuments({
      department: admin.department,
      status: 'Ongoing',
    });

    const completedTasks = await Task.countDocuments({
      department: admin.department,
      status: 'Completed',
    });

    const pendingApprovals = await Task.countDocuments({
      department: admin.department,
      status: 'Pending Review',
    });

    res.json({
      admin: admin.fullName,
      department: admin.department,
      stats: {
        assignedTasks,
        ongoingTasks,
        completedTasks,
        pendingApprovals,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching dashboard', error: error.message });
  }
});

// Get all tasks for admin's department
router.get('/tasks/:adminId', async (req, res) => {
  try {
    const { adminId } = req.params;
    const admin = await Admin.findById(adminId);

    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    const tasks = await Task.find({ department: admin.department })
      .sort({ priority: -1, submissionDate: -1 })
      .populate('studentId')
      .populate('assignedAdmin');

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching tasks', error: error.message });
  }
});

// Get tasks by status
router.get('/tasks/:adminId/:status', async (req, res) => {
  try {
    const { adminId, status } = req.params;
    const admin = await Admin.findById(adminId);

    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    const tasks = await Task.find({
      department: admin.department,
      status: status === 'all' ? { $exists: true } : status,
    })
      .sort({ priority: -1, submissionDate: -1 })
      .populate('studentId');

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching tasks', error: error.message });
  }
});

// Update task status
router.put('/tasks/:taskId/status', async (req, res) => {
  try {
    const { taskId } = req.params;
    const { status, adminId } = req.body;

    const task = await Task.findByIdAndUpdate(
      taskId,
      { status, assignedAdmin: adminId },
      { new: true }
    );

    // Add to audit trail
    task.auditTrail.push({
      action: `Status changed to ${status}`,
      performedBy: adminId,
      details: `Task status updated by admin`,
    });

    await task.save();

    res.json({ message: 'Task updated', task });
  } catch (error) {
    res.status(500).json({ message: 'Error updating task', error: error.message });
  }
});

// Request more information from student
router.post('/tasks/:taskId/request-info', async (req, res) => {
  try {
    const { taskId } = req.params;
    const { requiredInfo, adminId } = req.body;

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    task.status = 'Ongoing';
    task.auditTrail.push({
      action: 'More information requested',
      performedBy: adminId,
      details: `Required information: ${requiredInfo.join(', ')}`,
    });

    await task.save();

    res.json({ message: 'Information request sent to student', task });
  } catch (error) {
    res.status(500).json({ message: 'Error requesting information', error: error.message });
  }
});

export default router;
