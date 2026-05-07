import React from 'react';
import { motion } from 'framer-motion';
import './StatsWidget.css';

const colorConfigs = {
  cyan: { bg: 'rgba(6, 182, 212, 0.1)', border: 'rgba(6, 182, 212, 0.3)', text: '#06b6d4' },
  purple: { bg: 'rgba(124, 58, 237, 0.1)', border: 'rgba(124, 58, 237, 0.3)', text: '#7c3aed' },
  orange: { bg: 'rgba(249, 115, 22, 0.1)', border: 'rgba(249, 115, 22, 0.3)', text: '#f97316' },
  green: { bg: 'rgba(16, 185, 129, 0.1)', border: 'rgba(16, 185, 129, 0.3)', text: '#10b981' },
};

function StatsWidget({ label, value, color = 'purple' }) {
  const config = colorConfigs[color] || colorConfigs.purple;

  return (
    <motion.div
      className="stats-widget"
      style={{
        background: config.bg,
        borderColor: config.border,
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <div className="stats-label">{label}</div>
      <motion.div
        className="stats-value"
        style={{ color: config.text }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {value}
      </motion.div>
      <div className="stats-bar" style={{ background: config.text, opacity: 0.3 }} />
    </motion.div>
  );
}

export default StatsWidget;
