import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Download, CheckCircle, AlertCircle, Clock, Zap, Shield, ListChecks } from 'lucide-react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import './TaskDetail.css';

function TaskDetail() {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [admin, setAdmin] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    const adminData = localStorage.getItem('adminData');
    if (adminData) setAdmin(JSON.parse(adminData));
    fetchTask();
  }, [taskId]);

  const fetchTask = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.get(
        `http://localhost:5000/api/tasks/${taskId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTask(response.data);
      
      // Auto-analyze if not already analyzed
      if (!response.data.aiAnalysis || response.data.aiAnalysis.complexity === undefined) {
        analyzeTask();
      }
    } catch (error) {
      console.error('Error fetching task:', error);
    } finally {
      setLoading(false);
    }
  };

  const analyzeTask = async () => {
    try {
      setAiLoading(true);
      const token = localStorage.getItem('authToken');
      const response = await axios.post(
        `http://localhost:5000/api/ai/analyze/${taskId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      // Update task with analysis
      setTask((prevTask) => ({
        ...prevTask,
        aiAnalysis: response.data.analysis,
      }));
    } catch (error) {
      console.error('Error analyzing task:', error);
    } finally {
      setAiLoading(false);
    }
  };

  const updateTaskStatus = async (newStatus) => {
    try {
      const token = localStorage.getItem('authToken');
      await axios.put(
        `http://localhost:5000/api/admin/tasks/${taskId}/status`,
        { status: newStatus, adminId: admin.id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchTask();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  if (loading) {
    return (
      <div className="task-detail-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="task-detail-error">
        <p>Task not found</p>
      </div>
    );
  }

  const getRiskColor = (riskLevel) => {
    if (riskLevel === 'High') return '#ef4444';
    if (riskLevel === 'Medium') return '#f59e0b';
    return '#10b981';
  };

  return (
    <div className="task-detail-container">
      <Navbar admin={admin} onLogout={() => {}} />

      <motion.div
        className="task-detail-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {/* Back Button */}
        <motion.button
          className="back-btn"
          onClick={() => navigate('/dashboard')}
          whileHover={{ x: -5 }}
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </motion.button>

        <div className="detail-two-column">
          {/* LEFT SIDE - Task Information */}
          <motion.div
            className="detail-left glass-effect"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {/* Header */}
            <div className="detail-header">
              <div>
                <h1>{task.studentName}</h1>
                <p className="request-type">{task.requestType}</p>
              </div>
              <span className={`detail-status status-${task.status?.toLowerCase().replace(' ', '-')}`}>
                {task.status}
              </span>
            </div>

            {/* Student Info */}
            <section className="detail-section">
              <h3>📋 Student Information</h3>
              <div className="info-grid">
                <div className="info-item">
                  <span className="label">Full Name</span>
                  <span className="value">{task.studentName}</span>
                </div>
                <div className="info-item">
                  <span className="label">Email</span>
                  <span className="value">{task.studentEmail}</span>
                </div>
                <div className="info-item">
                  <span className="label">Department</span>
                  <span className="value">{task.department}</span>
                </div>
                <div className="info-item">
                  <span className="label">Priority</span>
                  <span className={`value priority-${task.priority?.toLowerCase()}`}>{task.priority}</span>
                </div>
              </div>
            </section>

            {/* Description */}
            <section className="detail-section">
              <h3>📝 Request Details</h3>
              <p className="description">{task.description}</p>
            </section>

            {/* Documents */}
            {task.documents && task.documents.length > 0 && (
              <section className="detail-section">
                <h3>📎 Documents ({task.documents.length})</h3>
                <div className="documents-list">
                  {task.documents.map((doc, i) => (
                    <motion.div
                      key={i}
                      className="document-item"
                      whileHover={{ x: 5 }}
                    >
                      <div className="doc-info">
                        <span className="doc-name">{doc.filename || doc.name}</span>
                        <span className="doc-size">{doc.fileSize || '256KB'}</span>
                      </div>
                      <button className="download-btn">
                        <Download size={16} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              </section>
            )}

            {/* Timeline */}
            {task.auditTrail && task.auditTrail.length > 0 && (
              <section className="detail-section">
                <h3>⏱️ Activity Timeline</h3>
                <div className="timeline">
                  {task.auditTrail.map((event, i) => (
                    <div key={i} className="timeline-item">
                      <div className="timeline-dot"></div>
                      <div className="timeline-content">
                        <p>{event.action}</p>
                        <small>{new Date(event.timestamp).toLocaleDateString()}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Action Buttons */}
            <div className="action-section">
              <motion.button
                className="action-btn approve"
                onClick={() => updateTaskStatus('Approved')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <CheckCircle size={20} />
                Approve
              </motion.button>
              <motion.button
                className="action-btn pending"
                onClick={() => updateTaskStatus('Pending Review')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <AlertCircle size={20} />
                Request Info
              </motion.button>
              <motion.button
                className="action-btn reject"
                onClick={() => updateTaskStatus('Rejected')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Reject
              </motion.button>
            </div>
          </motion.div>

          {/* RIGHT SIDE - AI Analysis Panel */}
          <motion.div
            className="detail-right glass-effect ai-panel"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="ai-header">
              <div className="ai-title">
                <Zap size={24} className="ai-icon" />
                <h2>AI Analysis</h2>
              </div>
              {aiLoading && <div className="ai-loading">Analyzing...</div>}
            </div>

            {task.aiAnalysis ? (
              <>
                {/* Complexity & Risk */}
                <div className="ai-metrics">
                  <motion.div
                    className="metric-card"
                    whileHover={{ y: -5 }}
                  >
                    <div className="metric-header">
                      <span className="metric-label">Complexity</span>
                      <span className={`metric-value complexity-${Math.ceil(task.aiAnalysis.complexity / 3.33)}`}>
                        {task.aiAnalysis.complexity}/10
                      </span>
                    </div>
                    <div className="metric-bar">
                      <div
                        className="metric-fill"
                        style={{ width: `${task.aiAnalysis.complexity * 10}%` }}
                      ></div>
                    </div>
                  </motion.div>

                  <motion.div
                    className="metric-card"
                    whileHover={{ y: -5 }}
                  >
                    <div className="metric-header">
                      <span className="metric-label">Risk Level</span>
                      <span
                        className="risk-badge"
                        style={{ backgroundColor: getRiskColor(task.aiAnalysis.riskLevel) }}
                      >
                        {task.aiAnalysis.riskLevel}
                      </span>
                    </div>
                  </motion.div>
                </div>

                {/* Required Documents */}
                {task.aiAnalysis.requiredDocuments && task.aiAnalysis.requiredDocuments.length > 0 && (
                  <section className="ai-section">
                    <h3>📋 Required Documents</h3>
                    <div className="checklist">
                      {task.aiAnalysis.requiredDocuments.map((doc, i) => (
                        <div key={i} className="checklist-item">
                          <input type="checkbox" id={`doc-${i}`} />
                          <label htmlFor={`doc-${i}`}>{doc}</label>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Missing Information */}
                {task.aiAnalysis.missingInformation && task.aiAnalysis.missingInformation.length > 0 && (
                  <section className="ai-section warning">
                    <h3>⚠️ Missing Information</h3>
                    <ul className="missing-list">
                      {task.aiAnalysis.missingInformation.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* Recommendations */}
                {task.aiAnalysis.recommendations && task.aiAnalysis.recommendations.length > 0 && (
                  <section className="ai-section">
                    <h3>💡 Recommendations</h3>
                    <div className="recommendations-list">
                      {task.aiAnalysis.recommendations.map((rec, i) => (
                        <div key={i} className="recommendation-item">
                          <span className="rec-number">{i + 1}</span>
                          <span>{rec}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Approval Steps */}
                {task.aiAnalysis.approvalSteps && task.aiAnalysis.approvalSteps.length > 0 && (
                  <section className="ai-section">
                    <h3>✓ Approval Workflow</h3>
                    <div className="workflow-steps">
                      {task.aiAnalysis.approvalSteps.map((step, i) => (
                        <div key={i} className="workflow-step">
                          <div className="step-circle">{i + 1}</div>
                          <div className="step-line"></div>
                          <span className="step-label">{step}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </>
            ) : (
              <div className="ai-empty">
                <p>No analysis available yet</p>
                <motion.button
                  className="analyze-btn"
                  onClick={analyzeTask}
                  whileHover={{ scale: 1.05 }}
                  disabled={aiLoading}
                >
                  {aiLoading ? 'Analyzing...' : 'Run Analysis'}
                </motion.button>
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default TaskDetail;
