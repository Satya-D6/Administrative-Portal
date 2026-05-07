import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogOut, Menu, X, BarChart3, Settings } from 'lucide-react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import TaskBoard from '../components/TaskBoard';
import AIAssistant from '../components/AIAssistant';
import StatsWidget from '../components/StatsWidget';
import './Dashboard.css';

function Dashboard() {
  const [admin, setAdmin] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTask, setSelectedTask] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    const adminData = localStorage.getItem('adminData');
    if (adminData) {
      const parsedAdmin = JSON.parse(adminData);
      setAdmin(parsedAdmin);
      fetchTasks(parsedAdmin.id);
    }
  }, []);

  const fetchTasks = async (adminId) => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.get(
        `http://localhost:5000/api/admin/tasks/${adminId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setTasks(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('adminData');
    navigate('/login');
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    return task.status === filter;
  });

  const stats = {
    assigned: tasks.filter(t => t.status === 'Assigned').length,
    ongoing: tasks.filter(t => t.status === 'Ongoing').length,
    completed: tasks.filter(t => t.status === 'Completed').length,
    pending: tasks.filter(t => t.status === 'Pending Review').length,
  };

  return (
    <div className="dashboard-container">
      <Navbar admin={admin} onLogout={handleLogout} />

      <div className="dashboard-content">
        {/* Sidebar */}
        <motion.div
          className={`dashboard-sidebar ${sidebarOpen ? 'open' : 'closed'}`}
          initial={false}
          animate={{ width: sidebarOpen ? '280px' : '0px' }}
        >
          <nav className="sidebar-nav">
            <h3 className="sidebar-title">Filters</h3>
            {[
              { label: 'All Tasks', value: 'all' },
              { label: 'Assigned', value: 'Assigned' },
              { label: 'Ongoing', value: 'Ongoing' },
              { label: 'Pending Review', value: 'Pending Review' },
              { label: 'Completed', value: 'Completed' },
            ].map(item => (
              <motion.button
                key={item.value}
                className={`nav-item ${filter === item.value ? 'active' : ''}`}
                onClick={() => setFilter(item.value)}
                whileHover={{ x: 5 }}
                whileTap={{ x: 0 }}
              >
                {item.label}
              </motion.button>
            ))}
          </nav>
        </motion.div>

        {/* Main Content */}
        <div className="dashboard-main">
          {/* Toggle Button */}
          <motion.button
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            whileHover={{ scale: 1.1 }}
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>

          {/* Stats Grid */}
          <div className="stats-grid">
            <StatsWidget label="Assigned" value={stats.assigned} color="cyan" />
            <StatsWidget label="Ongoing" value={stats.ongoing} color="purple" />
            <StatsWidget label="Pending" value={stats.pending} color="orange" />
            <StatsWidget label="Completed" value={stats.completed} color="green" />
          </div>

          {/* Main Board */}
          <div className="dashboard-board">
            <TaskBoard
              tasks={filteredTasks}
              loading={loading}
              onTaskSelect={setSelectedTask}
            />

            {selectedTask && (
              <AIAssistant task={selectedTask} admin={admin} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
