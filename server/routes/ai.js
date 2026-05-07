import express from 'express';
import { OpenAI } from 'openai';
import Task from '../models/Task.js';

const router = express.Router();

// Initialize OpenAI only if API key is provided
let openai = null;
if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'sk-dummy-key-for-demo') {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

// AI Analysis of task
router.post('/analyze/:taskId', async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Mock analysis if OpenAI is not configured
    if (!openai) {
      const mockAnalysis = {
        requiredDocuments: ['ID Proof', 'Academic Transcript'],
        missingInformation: [],
        complexity: Math.floor(Math.random() * 8) + 2,
        riskLevel: 'Low',
        recommendations: ['Verify documents', 'Contact student for clarification'],
        approvalSteps: ['Verification', 'Validation', 'Authorization']
      };
      
      task.aiAnalysis = mockAnalysis;
      await task.save();
      
      return res.json({
        message: 'Analysis complete (Demo mode)',
        analysis: mockAnalysis,
      });
    }

    const prompt = `Analyze this student request and provide structured guidance:
    
    Request Type: ${task.requestType}
    Description: ${task.description}
    
    Please provide in JSON format:
    {
      "requiredDocuments": [],
      "missingInformation": [],
      "complexity": (1-10),
      "riskLevel": "Low/Medium/High",
      "recommendations": [],
      "approvalSteps": []
    }`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
    });

    const analysisText = response.choices[0].message.content;
    const analysis = JSON.parse(analysisText);

    task.aiAnalysis = analysis;
    await task.save();

    res.json({
      message: 'AI analysis completed',
      analysis,
    });
  } catch (error) {
    res.status(500).json({ message: 'AI analysis failed', error: error.message });
  }
});

// AI-generated smart reply
router.post('/generate-reply/:taskId', async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Mock reply if OpenAI is not configured
    if (!openai) {
      const mockReplies = [
        `Dear ${task.studentName}, Thank you for submitting your request. We have received your ${task.requestType} request and it's currently being processed. We will review all documents and get back to you within 3-5 business days.`,
        `Hello ${task.studentName}, Your request has been assigned to our team. Please note that some additional information may be required. We'll contact you if needed.`,
        `Hi ${task.studentName}, We appreciate your patience. Your ${task.requestType} is in our queue and will be processed shortly.`
      ];
      
      return res.json({
        message: 'Smart reply generated (Demo mode)',
        reply: mockReplies[Math.floor(Math.random() * mockReplies.length)],
      });
    }

    const prompt = `Generate a professional, helpful response to this student request:
    
    Request Type: ${task.requestType}
    Student Name: ${task.studentName}
    Description: ${task.description}
    
    The response should be empathetic, clear, and guide the student on next steps.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
    });

    res.json({
      message: 'Smart reply generated',
      reply: response.choices[0].message.content,
    });
  } catch (error) {
    res.status(500).json({ message: 'Reply generation failed', error: error.message });
  }
});

// Predict approval complexity
router.post('/predict-complexity/:taskId', async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Mock complexity if OpenAI is not configured
    if (!openai) {
      return res.json({
        message: 'Complexity prediction complete (Demo mode)',
        complexity: Math.floor(Math.random() * 8) + 2,
        workflow: ['Initial Review', 'Document Verification', 'Final Approval'],
      });
    }

    const prompt = `Based on this request details, predict approval complexity and provide a workflow:
    
    Request Type: ${task.requestType}
    Priority: ${task.priority}
    Description: ${task.description}
    
    Provide a step-by-step approval workflow and complexity prediction.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
    });

    res.json({
      message: 'Complexity prediction generated',
      prediction: response.choices[0].message.content,
    });
  } catch (error) {
    res.status(500).json({ message: 'Prediction failed', error: error.message });
  }
});

export default router;
