import React from 'react';

const MyPortfolioPage = () => {
  const portfolio = [
    {
      projectName: 'Gujarat Mangrove Conservation',
      credits: 500,
      purchasePrice: 25,
      currentValue: 28,
      purchaseDate: '2024-08-15',
      status: 'Active'
    },
    {
      projectName: 'Kerala Backwater Restoration',
      credits: 250,
      purchasePrice: 28,
      currentValue: 30,
      purchaseDate: '2024-09-01',
      status: 'Active'
    }
  ];

  const totalCredits = portfolio.reduce((sum, p) => sum + p.credits, 0);
  const totalValue = portfolio.reduce((sum, p) => sum + (p.credits * p.currentValue), 0);

  return (
    <div>
      <div className="page-header">
        <h1>My Carbon Credit Portfolio</h1>
        <p>Track your carbon credit investments and offsets</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Credits Owned</h3>
          <span className="stat-number">{totalCredits.toLocaleString()}</span>
          <p className="stat-subtitle">tCO₂ equivalents</p>
        </div>
        <div className="stat-card">
          <h3>Portfolio Value</h3>
          <span className="stat-number">₹{totalValue.toLocaleString()}</span>
          <p className="stat-subtitle">Current market value</p>
        </div>
        <div className="stat-card">
          <h3>Credits Retired</h3>
          <span className="stat-number">150</span>
          <p className="stat-subtitle">For offsetting</p>
        </div>
        <div className="stat-card">
          <h3>CO₂ Offset</h3>
          <span className="stat-number">150</span>
          <p className="stat-subtitle">tonnes CO₂</p>
        </div>
      </div>

      <div className="card">
        <h2>Credit Holdings</h2>
        <div className="portfolio-list">
          {portfolio.map((holding, index) => (
            <div key={index} className="portfolio-card">
              <h3>{holding.projectName}</h3>
              <div className="holding-details">
                <p>Credits: {holding.credits.toLocaleString()} tCO₂</p>
                <p>Purchase Price: ₹{holding.purchasePrice}/tCO₂</p>
                <p>Current Value: ₹{holding.currentValue}/tCO₂</p>
                <p>Purchase Date: {holding.purchaseDate}</p>
              </div>
              <span className={`status-badge status-${holding.status.toLowerCase()}`}>
                {holding.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyPortfolioPage;
