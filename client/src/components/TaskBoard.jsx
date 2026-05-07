import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Flag, Clock, AlertCircle, Zap } from 'lucide-react';
import axios from 'axios';
import './TaskBoard.css';

function TaskBoard({ tasks, loading, onTaskSelect }) {
  const navigate = useNavigate();

  const getPriorityColor = (priority) => {
    const colors = {
      Critical: '#ef4444',
      High: '#f97316',
      Medium: '#f59e0b',
      Low: '#10b981',
    };
    return colors[priority] || '#cbd5e1';
  };

  const getStatusColor = (status) => {
    const colors = {
      Assigned: '#06b6d4',
      Ongoing: '#7c3aed',
      'Pending Review': '#f59e0b',
      Approved: '#10b981',
      Rejected: '#ef4444',
      Completed: '#10b981',
    };
    return colors[status] || '#cbd5e1';
  };

  if (loading) {
    return (
      <div className="task-board">
        <div className="loading-container">
          <div className="loading-spinner">
            <div></div>
            <div></div>
            <div></div>
          </div>
          <p>Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="task-board">
      <div className="board-header">
        <h2>Tasks Overview</h2>
        <span className="task-count">{tasks.length} tasks</span>
      </div>

      <div className="tasks-container">
        {tasks.length === 0 ? (
          <motion.div
            className="empty-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Zap size={48} />
            <p>No tasks found</p>
          </motion.div>
        ) : (
          tasks.map((task, index) => (
            <motion.div
              key={task._id}
              className="task-card glass-effect"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ x: 5 }}
              onClick={() => {
                onTaskSelect(task);
                navigate(`/task/${task._id}`);
              }}
            >
              {/* Priority Badge */}
              <div className="task-priority">
                <Flag
                  size={16}
                  fill={getPriorityColor(task.priority)}
                  color={getPriorityColor(task.priority)}
                />
                <span style={{ color: getPriorityColor(task.priority) }}>
                  {task.priority}
                </span>
              </div>

              {/* Main Content */}
              <div className="task-content">
                <h3 className="task-title">{task.studentName}</h3>
                <p className="task-type">{task.requestType}</p>
                <p className="task-description">{task.description.substring(0, 60)}...</p>

                {/* Info Row */}
                <div className="task-info">
                  <span className="info-item">
                    <Clock size={14} />
                    {new Date(task.submissionDate).toLocaleDateString()}
                  </span>
                  <span
                    className="status-badge"
                    style={{ borderColor: getStatusColor(task.status) }}
                  >
                    {task.status}
                  </span>
                </div>

                {/* AI Analysis */}
                {task.aiAnalysis && (
                  <div className="ai-analysis">
                    <AlertCircle size={14} />
                    <span>Complexity: {task.aiAnalysis.complexity}/10</span>
                  </div>
                )}
              </div>

              {/* Arrow */}
              <ChevronRight className="task-arrow" size={20} />
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}

export default TaskBoard;
