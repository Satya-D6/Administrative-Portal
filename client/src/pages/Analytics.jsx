import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Users, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Navbar from '../components/Navbar';
import './Analytics.css';

function Analytics() {
  const data = [
    { name: 'Mon', assigned: 12, completed: 8, pending: 4 },
    { name: 'Tue', assigned: 15, completed: 10, pending: 5 },
    { name: 'Wed', assigned: 18, completed: 14, pending: 4 },
    { name: 'Thu', assigned: 14, completed: 12, pending: 2 },
    { name: 'Fri', assigned: 20, completed: 16, pending: 4 },
    { name: 'Sat', assigned: 10, completed: 8, pending: 2 },
    { name: 'Sun', assigned: 8, completed: 6, pending: 2 },
  ];

  const stats = [
    { label: 'Total Requests', value: 127, icon: Users, trend: '+12%' },
    { label: 'Avg Processing Time', value: '2.3 hrs', icon: Clock, trend: '-8%' },
    { label: 'Approval Rate', value: '94%', icon: TrendingUp, trend: '+5%' },
    { label: 'Active Tasks', value: 23, icon: BarChart3, trend: '-3%' },
  ];

  return (
    <div className="analytics-container">
      <Navbar />

      <motion.div
        className="analytics-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h1 className="analytics-title">Analytics & Intelligence</h1>

        {/* Stats Grid */}
        <div className="stats-grid">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                className="stat-card glass-effect"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="stat-header">
                  <Icon size={24} className="stat-icon" />
                  <span className="stat-trend">{stat.trend}</span>
                </div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Chart */}
        <motion.div
          className="chart-container glass-effect"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2>Weekly Task Trends</h2>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(124, 58, 237, 0.2)" />
              <XAxis stroke="#cbd5e1" />
              <YAxis stroke="#cbd5e1" />
              <Tooltip
                contentStyle={{
                  background: 'rgba(26, 31, 58, 0.9)',
                  border: '1px solid rgba(124, 58, 237, 0.3)',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Bar dataKey="assigned" fill="#7c3aed" />
              <Bar dataKey="completed" fill="#10b981" />
              <Bar dataKey="pending" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Analytics;
