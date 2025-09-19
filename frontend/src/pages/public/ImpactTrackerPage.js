import React from 'react';

const ImpactTrackerPage = () => {
  return (
    <div>
      <div className="page-header">
        <h1>Impact Tracker</h1>
        <p>Track the environmental impact of blue carbon restoration</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>CO₂ Sequestered</h3>
          <span className="stat-number">12,450</span>
          <p className="stat-subtitle">tonnes CO₂ total</p>
        </div>
        <div className="stat-card">
          <h3>Mangroves Planted</h3>
          <span className="stat-number">85,230</span>
          <p className="stat-subtitle">Trees planted</p>
        </div>
        <div className="stat-card">
          <h3>Coastline Protected</h3>
          <span className="stat-number">45.2</span>
          <p className="stat-subtitle">Kilometers</p>
        </div>
        <div className="stat-card">
          <h3>Biodiversity Index</h3>
          <span className="stat-number">0.82</span>
          <p className="stat-subtitle">Improvement score</p>
        </div>
      </div>

      <div className="card">
        <h2>Environmental Impact</h2>
        <p>Blue carbon restoration projects have successfully sequestered over 12,000 tonnes of CO₂ equivalent while providing crucial ecosystem services including coastal protection, biodiversity conservation, and livelihood support for local communities.</p>
      </div>
    </div>
  );
};

export default ImpactTrackerPage;
