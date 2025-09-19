import React from 'react';

const TransparencyHubPage = () => {
  const transparencyMetrics = [
    { metric: 'Data Verification', score: 98.5, description: 'Percentage of data verified by independent verifiers' },
    { metric: 'Blockchain Anchoring', score: 100, description: 'All transactions recorded on blockchain' },
    { metric: 'Public Access', score: 95.2, description: 'Percentage of data publicly accessible' },
    { metric: 'Community Participation', score: 87.3, description: 'Active community involvement in projects' }
  ];

  return (
    <div>
      <div className="page-header">
        <h1>Transparency Hub</h1>
        <p>Open access to system transparency and accountability metrics</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Transparency Score</h3>
          <span className="stat-number">95.3%</span>
          <p className="stat-subtitle">Overall system transparency</p>
        </div>
        <div className="stat-card">
          <h3>Public Reports</h3>
          <span className="stat-number">156</span>
          <p className="stat-subtitle">Available for download</p>
        </div>
        <div className="stat-card">
          <h3>Blockchain Records</h3>
          <span className="stat-number">45,230</span>
          <p className="stat-subtitle">Immutable transactions</p>
        </div>
        <div className="stat-card">
          <h3>Data Points</h3>
          <span className="stat-number">1.2M</span>
          <p className="stat-subtitle">Publicly accessible</p>
        </div>
      </div>

      <div className="card">
        <h2>Transparency Metrics</h2>
        <div className="transparency-metrics">
          {transparencyMetrics.map((item, index) => (
            <div key={index} className="metric-item">
              <div className="metric-header">
                <h3>{item.metric}</h3>
                <span className="metric-score">{item.score}%</span>
              </div>
              <p>{item.description}</p>
              <div className="metric-bar">
                <div 
                  className="metric-fill" 
                  style={{ width: `${item.score}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TransparencyHubPage;
