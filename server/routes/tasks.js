import express from 'express';
import Task from '../models/Task.js';
import Student from '../models/Student.js';

const router = express.Router();

// Create new task (from student request)
router.post('/create', async (req, res) => {
  try {
    const {
      studentId,
      studentName,
      studentEmail,
      requestType,
      department,
      description,
      documents,
    } = req.body;

    const priority = calculatePriority(requestType);

    const newTask = new Task({
      studentId,
      studentName,
      studentEmail,
      requestType,
      department,
      description,
      documents,
      priority,
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    });

    await newTask.save();

    res.json({ message: 'Task created successfully', task: newTask });
  } catch (error) {
    res.status(500).json({ message: 'Error creating task', error: error.message });
  }
});

// Get task details
router.get('/:taskId', async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId)
      .populate('studentId')
      .populate('assignedAdmin');

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching task', error: error.message });
  }
});

// Update task
router.put('/:taskId', async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.taskId, req.body, {
      new: true,
    });

    res.json({ message: 'Task updated', task });
  } catch (error) {
    res.status(500).json({ message: 'Error updating task', error: error.message });
  }
});

// Calculate priority based on request type
function calculatePriority(requestType) {
  const highPriorityRequests = [
    'Certificate Generation',
    'Scholarship Application',
  ];
  const criticalRequests = ['Placement Support'];

  if (criticalRequests.includes(requestType)) return 'Critical';
  if (highPriorityRequests.includes(requestType)) return 'High';
  return 'Medium';
}

export default router;
