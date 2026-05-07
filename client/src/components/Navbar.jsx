import React from 'react';
import { motion } from 'framer-motion';
import { LogOut, Bell, User } from 'lucide-react';
import './Navbar.css';

function Navbar({ admin, onLogout }) {
  const [showNotifications, setShowNotifications] = React.useState(false);

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="navbar-content">
        {/* Logo */}
        <div className="navbar-logo">
          <div className="logo-icon">⚡</div>
          <span>Admin Portal</span>
        </div>

        {/* Center Info */}
        <div className="navbar-center">
          <span className="system-status">
            <span className="status-dot"></span>
            System Online
          </span>
        </div>

        {/* Right Controls */}
        <div className="navbar-controls">
          {/* Notifications */}
          <motion.div
            className="control-item"
            whileHover={{ scale: 1.1 }}
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} />
            <span className="notification-badge">3</span>
          </motion.div>

          {/* Admin Info */}
          <div className="admin-info">
            <User size={20} />
            <div className="admin-details">
              <p className="admin-name">{admin?.fullName || 'Admin'}</p>
              <p className="admin-dept">{admin?.department || 'Department'}</p>
            </div>
          </div>

          {/* Logout */}
          <motion.button
            className="logout-btn"
            onClick={onLogout}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <LogOut size={20} />
          </motion.button>
        </div>
      </div>

      {/* Notifications Dropdown */}
      {showNotifications && (
        <motion.div
          className="notifications-panel"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="notification-item">
            <p>5 new tasks assigned</p>
            <small>2 minutes ago</small>
          </div>
          <div className="notification-item">
            <p>Certificate approved by system</p>
            <small>15 minutes ago</small>
          </div>
          <div className="notification-item">
            <p>Request requires manual review</p>
            <small>1 hour ago</small>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}

export default Navbar;
