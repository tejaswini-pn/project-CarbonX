import React from 'react';

const ESGReportsPage = () => {
  const reports = [
    {
      title: 'Q3 2024 Carbon Footprint Report',
      date: '2024-09-15',
      type: 'Quarterly',
      status: 'Available'
    },
    {
      title: 'Annual Sustainability Report 2023',
      date: '2024-01-15',
      type: 'Annual',
      status: 'Available'
    }
  ];

  return (
    <div>
      <div className="page-header">
        <h1>ESG Reports</h1>
        <p>Generate and download ESG compliance reports</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Carbon Footprint Reduced</h3>
          <span className="stat-number">750</span>
          <p className="stat-subtitle">tonnes CO₂ this year</p>
        </div>
        <div className="stat-card">
          <h3>SDG Contributions</h3>
          <span className="stat-number">5</span>
          <p className="stat-subtitle">UN Sustainable Development Goals</p>
        </div>
        <div className="stat-card">
          <h3>Communities Supported</h3>
          <span className="stat-number">12</span>
          <p className="stat-subtitle">Through credit purchases</p>
        </div>
        <div className="stat-card">
          <h3>Offset Percentage</h3>
          <span className="stat-number">45%</span>
          <p className="stat-subtitle">Of total emissions</p>
        </div>
      </div>

      <div className="card">
        <h2>Available Reports</h2>
        <div className="reports-list">
          {reports.map((report, index) => (
            <div key={index} className="report-card">
              <h3>{report.title}</h3>
              <p>Generated: {report.date}</p>
              <p>Type: {report.type}</p>
              <span className={`status-badge status-${report.status.toLowerCase()}`}>
                {report.status}
              </span>
              <button className="btn btn--primary">Download PDF</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ESGReportsPage;
