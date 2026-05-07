import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, ArrowRight, ArrowLeft, Zap, Flag, Clock } from 'lucide-react';
import axios from 'axios';
import './TaskNavigation.css';

export default function TaskNavigation() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDept, setFilterDept] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const adminData = localStorage.getItem('adminData');
    const authToken = localStorage.getItem('authToken');
    
    if (!adminData || !authToken) {
      navigate('/login');
      return;
    }

    const parsedAdmin = JSON.parse(adminData);
    setAdmin(parsedAdmin);
    fetchAllTasks(parsedAdmin.id, authToken);
  }, [navigate]);

  const fetchAllTasks = async (adminId, token) => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/admin/tasks/${adminId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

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

  // Get unique departments
  const departments = ['all', ...new Set(tasks.map(t => t.department))];
  const statuses = ['all', ...new Set(tasks.map(t => t.status))];

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = 
      task.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.requestType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.studentEmail.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDept = filterDept === 'all' || task.department === filterDept;
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus;

    return matchesSearch && matchesDept && matchesStatus;
  });

  // Stats
  const stats = {
    total: tasks.length,
    assigned: tasks.filter(t => t.status === 'Assigned').length,
    ongoing: tasks.filter(t => t.status === 'Ongoing').length,
    completed: tasks.filter(t => t.status === 'Completed').length,
  };

  return (
    <div className="task-navigation-container">
      {/* Header */}
      <header className="task-nav-header">
        <div className="header-content">
          <motion.button
            className="back-btn"
            onClick={() => navigate('/dashboard')}
            whileHover={{ x: -5 }}
          >
            <ArrowLeft size={20} />
            Back to Dashboard
          </motion.button>
          <h1>Task Navigation Center</h1>
          <div style={{ width: '120px' }}></div>
        </div>
      </header>

      {/* Main Content */}
      <div className="task-nav-content">
        {/* Stats Section */}
        <section className="stats-section">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(6, 182, 212, 0.2)' }}>
              📊
            </div>
            <div className="stat-info">
              <span className="stat-label">Total Tasks</span>
              <span className="stat-value">{stats.total}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(124, 58, 237, 0.2)' }}>
              ✓
            </div>
            <div className="stat-info">
              <span className="stat-label">Assigned</span>
              <span className="stat-value">{stats.assigned}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(249, 115, 22, 0.2)' }}>
              ⏳
            </div>
            <div className="stat-info">
              <span className="stat-label">Ongoing</span>
              <span className="stat-value">{stats.ongoing}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.2)' }}>
              ✅
            </div>
            <div className="stat-info">
              <span className="stat-label">Completed</span>
              <span className="stat-value">{stats.completed}</span>
            </div>
          </div>
        </section>

        {/* Search & Filters */}
        <section className="filters-section">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search by student name, email, or request type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filters-row">
            <div className="filter-group">
              <label>Department</label>
              <select value={filterDept} onChange={(e) => setFilterDept(e.target.value)}>
                {departments.map(dept => (
                  <option key={dept} value={dept}>
                    {dept === 'all' ? 'All Departments' : dept}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Status</label>
              <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Status' : status}
                  </option>
                ))}
              </select>
            </div>

            <button 
              className="reset-btn"
              onClick={() => {
                setSearchTerm('');
                setFilterDept('all');
                setFilterStatus('all');
              }}
            >
              Reset Filters
            </button>
          </div>
        </section>

        {/* Tasks List */}
        <section className="tasks-section">
          <div className="section-header">
            <h2>Available Tasks</h2>
            <span className="task-count">{filteredTasks.length} tasks</span>
          </div>

          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading tasks...</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <motion.div
              className="empty-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Zap size={48} />
              <p>No tasks found</p>
              <small>Try adjusting your filters or search terms</small>
            </motion.div>
          ) : (
            <div className="tasks-grid">
              {filteredTasks.map((task, index) => (
                <motion.div
                  key={task._id}
                  className="task-nav-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                  onClick={() => navigate(`/task/${task._id}`)}
                >
                  {/* Header */}
                  <div className="card-header">
                    <div className="card-title-section">
                      <h3>{task.studentName}</h3>
                      <p className="request-type">{task.requestType}</p>
                    </div>
                    <ArrowRight size={20} className="card-arrow" />
                  </div>

                  {/* Info Row */}
                  <div className="card-info">
                    <div className="info-item">
                      <span className="info-label">📧 Email</span>
                      <span className="info-value">{task.studentEmail}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">🏢 Department</span>
                      <span className="info-value">{task.department}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="card-description">
                    {task.description.substring(0, 80)}...
                  </p>

                  {/* Footer */}
                  <div className="card-footer">
                    <div className="footer-left">
                      <div className="priority-badge" style={{ color: getPriorityColor(task.priority) }}>
                        <Flag size={14} fill={getPriorityColor(task.priority)} />
                        {task.priority}
                      </div>
                      {task.aiAnalysis && (
                        <div className="complexity-badge">
                          <Zap size={14} />
                          {task.aiAnalysis.complexity}/10
                        </div>
                      )}
                    </div>
                    <div
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(task.status) + '20', borderColor: getStatusColor(task.status) }}
                    >
                      {task.status}
                    </div>
                  </div>

                  {/* Date */}
                  <div className="card-date">
                    <Clock size={12} />
                    {new Date(task.submissionDate).toLocaleDateString()}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
