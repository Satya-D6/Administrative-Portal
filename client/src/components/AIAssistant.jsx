import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader, CheckCircle, AlertTriangle, Zap, FileText } from 'lucide-react';
import axios from 'axios';
import './AIAssistant.css';

function AIAssistant({ task, admin }) {
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (task) {
      performAIAnalysis();
    }
  }, [task]);

  const performAIAnalysis = async () => {
    setAnalyzing(true);
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.post(
        `http://localhost:5000/api/ai/analyze/${task._id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAnalysis(response.data.analysis);
      addMessage('AI Assistant', `Task analyzed. Complexity: ${response.data.analysis.complexity}/10. Risk Level: ${response.data.analysis.riskLevel}`);
    } catch (error) {
      addMessage('System', 'Error analyzing task. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const addMessage = (sender, content) => {
    setMessages(prev => [...prev, { sender, content, timestamp: new Date() }]);
  };

  const generateSmartReply = async () => {
    setAnalyzing(true);
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.post(
        `http://localhost:5000/api/ai/generate-reply/${task._id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      addMessage('AI Assistant', response.data.reply);
    } catch (error) {
      addMessage('System', 'Error generating reply.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <motion.div
      className="ai-assistant glass-effect"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="assistant-header">
        <div className="header-title">
          <Zap size={20} className="title-icon" />
          <h3>AI Assistant</h3>
        </div>
        <p className="header-subtitle">Decision Support</p>
      </div>

      {/* Analysis Summary */}
      {analysis && (
        <motion.div
          className="analysis-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="section-title">Analysis</div>

          {/* Complexity */}
          <div className="analysis-item">
            <div className="item-label">Complexity</div>
            <div className="complexity-bar">
              <div
                className="complexity-fill"
                style={{ width: `${(analysis.complexity / 10) * 100}%` }}
              />
            </div>
            <span className="item-value">{analysis.complexity}/10</span>
          </div>

          {/* Risk Level */}
          <div className="analysis-item">
            <div className="item-label">Risk Level</div>
            <span
              className={`risk-badge risk-${analysis.riskLevel.toLowerCase()}`}
            >
              {analysis.riskLevel}
            </span>
          </div>

          {/* Missing Documents */}
          {analysis.missingInformation && analysis.missingInformation.length > 0 && (
            <div className="analysis-item">
              <div className="item-label">Missing Information</div>
              <div className="items-list">
                {analysis.missingInformation.map((item, i) => (
                  <div key={i} className="list-item">
                    <AlertTriangle size={14} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommendations */}
          {analysis.recommendations && analysis.recommendations.length > 0 && (
            <div className="analysis-item">
              <div className="item-label">Recommendations</div>
              <div className="items-list">
                {analysis.recommendations.map((rec, i) => (
                  <div key={i} className="list-item">
                    <CheckCircle size={14} />
                    {rec}
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Action Buttons */}
      <div className="action-buttons">
        <motion.button
          className="action-btn primary"
          onClick={generateSmartReply}
          disabled={analyzing}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {analyzing ? <Loader size={16} className="animate-spin" /> : <Send size={16} />}
          Generate Reply
        </motion.button>
        <motion.button
          className="action-btn secondary"
          onClick={performAIAnalysis}
          disabled={analyzing}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Zap size={16} />
          Re-analyze
        </motion.button>
      </div>

      {/* Chat Area */}
      <div className="chat-container">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            className={`chat-message ${msg.sender.toLowerCase()}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="message-sender">{msg.sender}</div>
            <div className="message-content">{msg.content}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default AIAssistant;
