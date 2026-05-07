import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Zap, Shield, BarChart3, Users, CheckCircle, Clock } from 'lucide-react';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Zap,
      title: 'Fast Processing',
      description: 'AI-powered analysis for quick task processing and decision-making'
    },
    {
      icon: Shield,
      title: 'Secure & Safe',
      description: 'Enterprise-grade security with encrypted data and role-based access control'
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reports',
      description: 'Comprehensive dashboard with real-time analytics and insights'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Seamless workflow management across multiple departments'
    },
    {
      icon: CheckCircle,
      title: 'Approval Workflow',
      description: 'Automated approval process with audit trails and notifications'
    },
    {
      icon: Clock,
      title: 'Real-Time Updates',
      description: 'Live task status updates and instant notifications'
    }
  ];

  return (
    <div className="home-container">
      {/* Navigation Header */}
      <header className="home-header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">📋</div>
            <span>AdminPortal</span>
          </div>
          <button 
            className="login-btn"
            onClick={() => navigate('/login')}
          >
            <span>Sign In</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            AI-Powered Administrative Portal
          </h1>
          <p className="hero-subtitle">
            Streamline your administrative processes with intelligent task management,
            automated workflows, and comprehensive analytics
          </p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/login')}
            >
              Get Started
              <ArrowRight size={20} />
            </button>
            <button className="btn btn-secondary">
              Learn More
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Tasks Processed</div>
            </div>
            <div className="stat">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
            <div className="stat">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support</div>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">
            <div className="card-header">High Priority</div>
            <div className="card-progress">
              <div className="progress-bar" style={{ width: '75%' }}></div>
            </div>
            <div className="card-text">Room Change Request</div>
          </div>
          <div className="floating-card card-2">
            <div className="card-header">Ongoing</div>
            <div className="card-progress">
              <div className="progress-bar" style={{ width: '45%' }}></div>
            </div>
            <div className="card-text">Fee Waiver Application</div>
          </div>
          <div className="floating-card card-3">
            <div className="card-header">Pending</div>
            <div className="card-progress">
              <div className="progress-bar" style={{ width: '60%' }}></div>
            </div>
            <div className="card-text">Support Ticket</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="features-header">
          <h2>Powerful Features</h2>
          <p>Everything you need to manage administrative tasks efficiently</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <Icon size={32} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Departments Section */}
      <section className="departments">
        <h2>Supported Departments</h2>
        <div className="departments-grid">
          <div className="dept-card">
            <div className="dept-icon">📜</div>
            <h3>Certificate</h3>
            <p>Certificate generation and verification</p>
          </div>
          <div className="dept-card">
            <div className="dept-icon">📝</div>
            <h3>Exam Cell</h3>
            <p>Exam scheduling and result management</p>
          </div>
          <div className="dept-card">
            <div className="dept-icon">💰</div>
            <h3>Scholarship</h3>
            <p>Scholarship applications and processing</p>
          </div>
          <div className="dept-card">
            <div className="dept-icon">🏠</div>
            <h3>Hostel</h3>
            <p>Hostel allocation and facility management</p>
          </div>
          <div className="dept-card">
            <div className="dept-icon">🚌</div>
            <h3>Transport</h3>
            <p>Transport pass and commute management</p>
          </div>
          <div className="dept-card">
            <div className="dept-icon">💻</div>
            <h3>IT Support</h3>
            <p>Technical issues and system support</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Submit Request</h3>
            <p>Submit your administrative request or task</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>AI Analysis</h3>
            <p>AI analyzes complexity and requirements</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Review & Approve</h3>
            <p>Admin reviews and approves the request</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Completion</h3>
            <p>Task completed with full documentation</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-content">
          <h2>Ready to Get Started?</h2>
          <p>Join our administrative portal and streamline your workflow today</p>
          <div className="cta-buttons">
            <button 
              className="btn btn-primary btn-lg"
              onClick={() => navigate('/login')}
            >
              Sign In Now
              <ArrowRight size={20} />
            </button>
            <button 
              className="btn btn-secondary btn-lg"
              onClick={() => navigate('/tasks')}
            >
              Explore Tasks
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>AdminPortal</h4>
            <p>AI-powered administrative task management</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#departments">Departments</a></li>
              <li><a href="#how-it-works">How It Works</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#support">Contact Support</a></li>
              <li><a href="#docs">Documentation</a></li>
              <li><a href="#status">System Status</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#security">Security</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Administrative Portal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
