import React from 'react';

const CreditRegistryPage = () => {
  const creditRegistry = [
    {
      serialNumber: 'CC-IND-001-2024-001',
      projectName: 'Gujarat Mangrove Conservation',
      credits: 6080,
      issueDate: '2024-09-10',
      status: 'Active'
    },
    {
      serialNumber: 'CC-IND-002-2024-001',
      projectName: 'Kerala Backwater Restoration',
      credits: 1690,
      issueDate: '2024-09-08',
      status: 'Active'
    }
  ];

  return (
    <div>
      <div className="page-header">
        <h1>National Carbon Credit Registry</h1>
        <p>Official registry of all issued carbon credits</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Credits Issued</h3>
          <span className="stat-number">12,450</span>
          <p className="stat-subtitle">tCO₂ equivalents</p>
        </div>
        <div className="stat-card">
          <h3>Active Credits</h3>
          <span className="stat-number">8,340</span>
          <p className="stat-subtitle">Available for trade</p>
        </div>
        <div className="stat-card">
          <h3>Retired Credits</h3>
          <span className="stat-number">4,110</span>
          <p className="stat-subtitle">Permanently retired</p>
        </div>
        <div className="stat-card">
          <h3>Registered Projects</h3>
          <span className="stat-number">24</span>
          <p className="stat-subtitle">Approved projects</p>
        </div>
      </div>

      <div className="card">
        <h2>Credit Registry</h2>
        <div className="registry-list">
          {creditRegistry.map(credit => (
            <div key={credit.serialNumber} className="registry-card">
              <h3>{credit.projectName}</h3>
              <p>Serial: {credit.serialNumber}</p>
              <p>Credits: {credit.credits.toLocaleString()} tCO₂</p>
              <p>Issued: {credit.issueDate}</p>
              <span className={`status-badge status-${credit.status.toLowerCase()}`}>
                {credit.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CreditRegistryPage;
