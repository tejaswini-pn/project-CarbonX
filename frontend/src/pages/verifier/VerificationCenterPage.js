import React, { useState } from 'react';

const VerificationCenterPage = () => {
  const [pendingVerifications, setPendingVerifications] = useState([
    {
      id: 'VER-001',
      projectName: 'Sundarbans Phase II',
      submittedBy: 'Sundarbans Fishermen Cooperative',
      submissionDate: '2024-09-15',
      dataPoints: 45,
      photos: 12,
      priority: 'High',
      status: 'Pending Review'
    },
    {
      id: 'VER-002', 
      projectName: 'Kerala Backwaters',
      submittedBy: 'Kerala Coastal Village Group',
      submissionDate: '2024-09-14',
      dataPoints: 32,
      photos: 8,
      priority: 'Medium',
      status: 'In Progress'
    }
  ]);

  const handleStartVerification = (verificationId) => {
    console.log('Starting verification for:', verificationId);
    // Navigate to detailed verification page
  };

  return (
    <div>
      <div className="page-header">
        <h1>MRV Verification Center</h1>
        <p>Review and verify field data submissions</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Pending Verifications</h3>
          <span className="stat-number">{pendingVerifications.length}</span>
          <p className="stat-subtitle">Awaiting your review</p>
        </div>
        <div className="stat-card">
          <h3>Completed This Month</h3>
          <span className="stat-number">12</span>
          <p className="stat-subtitle">Successfully verified</p>
        </div>
        <div className="stat-card">
          <h3>Average Processing Time</h3>
          <span className="stat-number">2.3</span>
          <p className="stat-subtitle">days per verification</p>
        </div>
        <div className="stat-card">
          <h3>Verification Accuracy</h3>
          <span className="stat-number">98.5%</span>
          <p className="stat-subtitle">quality score</p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Pending Verification Requests</h2>
          <div className="filter-controls">
            <select className="form-select">
              <option>All Priorities</option>
              <option>High Priority</option>
              <option>Medium Priority</option>
              <option>Low Priority</option>
            </select>
          </div>
        </div>

        <div className="verification-list">
          {pendingVerifications.map(verification => (
            <div key={verification.id} className="verification-card">
              <div className="verification-header">
                <div>
                  <h3>{verification.projectName}</h3>
                  <p>ID: {verification.id} | Submitted by: {verification.submittedBy}</p>
                </div>
                <div className={`priority-badge priority-${verification.priority.toLowerCase()}`}>
                  {verification.priority} Priority
                </div>
              </div>

              <div className="verification-stats">
                <div className="stat-item">
                  <span className="stat-label">Data Points</span>
                  <span className="stat-value">{verification.dataPoints}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Photos</span>
                  <span className="stat-value">{verification.photos}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Submitted</span>
                  <span className="stat-value">{verification.submissionDate}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Status</span>
                  <span className={`status-badge status-${verification.status.replace(' ', '-').toLowerCase()}`}>
                    {verification.status}
                  </span>
                </div>
              </div>

              <div className="verification-actions">
                <button 
                  className="btn btn--primary"
                  onClick={() => handleStartVerification(verification.id)}
                >
                  Start Verification
                </button>
                <button className="btn btn--outline">View Details</button>
                <button className="btn btn--outline">Download Data</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VerificationCenterPage;
