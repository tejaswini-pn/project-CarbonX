import React, { useState } from 'react';

const VerifierManagementPage = () => {
  const [verifiers, setVerifiers] = useState([
    {
      id: 'VER-001',
      name: 'Dr. Priya Sharma',
      email: 'priya.sharma@forestresearch.org',
      organization: 'Indian Institute of Forest Research',
      specialization: ['Remote Sensing', 'Mangrove Ecology'],
      location: 'Dehradun, India',
      status: 'Active',
      verificationCount: 23,
      successRate: 96.2,
      avgProcessingTime: 2.1,
      lastActive: '2024-09-15',
      currentAssignments: 3
    },
    {
      id: 'VER-002',
      name: 'Prof. Arun Patel',
      email: 'arun.patel@ifs.gov.in',
      organization: 'Indian Forest Service',
      specialization: ['Carbon Accounting', 'MRV Systems'],
      location: 'Bhopal, India',
      status: 'Active',
      verificationCount: 31,
      successRate: 98.1,
      avgProcessingTime: 1.8,
      lastActive: '2024-09-14',
      currentAssignments: 5
    }
  ]);

  const [showAddVerifier, setShowAddVerifier] = useState(false);

  const handleAssignProject = (verifierId) => {
    console.log('Assigning project to verifier:', verifierId);
  };

  const handleSuspendVerifier = (verifierId) => {
    setVerifiers(prev =>
      prev.map(v => v.id === verifierId ? {...v, status: 'Suspended'} : v)
    );
  };

  return (
    <div>
      <div className="page-header">
        <h1>Verifier Network Management</h1>
        <p>Manage certified verifiers and their assignments</p>
        <button 
          className="btn btn--primary btn--lg"
          onClick={() => setShowAddVerifier(true)}
        >
          + Add New Verifier
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Active Verifiers</h3>
          <span className="stat-number">{verifiers.filter(v => v.status === 'Active').length}</span>
          <p className="stat-subtitle">Currently available</p>
        </div>
        <div className="stat-card">
          <h3>Total Verifications</h3>
          <span className="stat-number">{verifiers.reduce((sum, v) => sum + v.verificationCount, 0)}</span>
          <p className="stat-subtitle">Completed to date</p>
        </div>
        <div className="stat-card">
          <h3>Average Success Rate</h3>
          <span className="stat-number">{(verifiers.reduce((sum, v) => sum + v.successRate, 0) / verifiers.length).toFixed(1)}%</span>
          <p className="stat-subtitle">Across all verifiers</p>
        </div>
        <div className="stat-card">
          <h3>Current Workload</h3>
          <span className="stat-number">{verifiers.reduce((sum, v) => sum + v.currentAssignments, 0)}</span>
          <p className="stat-subtitle">Active assignments</p>
        </div>
      </div>

      <div className="card">
        <h2>Certified Verifiers</h2>
        
        <div className="verifier-list">
          {verifiers.map(verifier => (
            <div key={verifier.id} className="verifier-card">
              <div className="verifier-header">
                <div className="verifier-info">
                  <h3>{verifier.name}</h3>
                  <p>{verifier.organization}</p>
                  <p>{verifier.email}</p>
                </div>
                <div className="verifier-status">
                  <span className={`status-badge status-${verifier.status.toLowerCase()}`}>
                    {verifier.status}
                  </span>
                  <p>ID: {verifier.id}</p>
                </div>
              </div>

              <div className="verifier-details">
                <div className="specialization-tags">
                  {verifier.specialization.map(spec => (
                    <span key={spec} className="spec-tag">{spec}</span>
                  ))}
                </div>
                
                <div className="performance-metrics">
                  <div className="metric">
                    <span className="metric-label">Verifications</span>
                    <span className="metric-value">{verifier.verificationCount}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Success Rate</span>
                    <span className="metric-value">{verifier.successRate}%</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Avg Time</span>
                    <span className="metric-value">{verifier.avgProcessingTime} days</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Current Load</span>
                    <span className="metric-value">{verifier.currentAssignments} projects</span>
                  </div>
                </div>
              </div>

              <div className="verifier-actions">
                <button 
                  className="btn btn--primary"
                  onClick={() => handleAssignProject(verifier.id)}
                  disabled={verifier.status !== 'Active'}
                >
                  Assign Project
                </button>
                <button className="btn btn--outline">View Performance</button>
                <button className="btn btn--outline">Contact</button>
                <button 
                  className="btn btn--warning"
                  onClick={() => handleSuspendVerifier(verifier.id)}
                >
                  Suspend
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VerifierManagementPage;
