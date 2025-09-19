import React, { useState } from 'react';

const CreditMarketplacePage = () => {
  const [availableCredits, setAvailableCredits] = useState([
    {
      id: 'CC-001',
      projectName: 'Gujarat Mangrove Conservation',
      location: 'Gujarat, India',
      credits: 1500,
      price: 25,
      totalValue: 37500,
      verificationDate: '2024-09-10',
      verifiedBy: 'Dr. Priya Sharma',
      projectImages: ['image1.jpg', 'image2.jpg'],
      additionalBenefits: ['Biodiversity', 'Livelihood', 'Coastal Protection'],
      vintage: 2024,
      standard: 'VCS + CCB',
      permanence: '25 years'
    },
    {
      id: 'CC-002',
      projectName: 'Kerala Backwater Restoration',
      location: 'Kerala, India',
      credits: 890,
      price: 28,
      totalValue: 24920,
      verificationDate: '2024-09-08',
      verifiedBy: 'Prof. Arun Patel',
      projectImages: ['image3.jpg', 'image4.jpg'],
      additionalBenefits: ['Tourism', 'Water Quality', 'Fisheries'],
      vintage: 2024,
      standard: 'VCS',
      permanence: '30 years'
    }
  ]);

  const [cart, setCart] = useState([]);
  const [filters, setFilters] = useState({
    location: '',
    priceRange: '',
    vintage: '',
    standard: ''
  });

  const handleAddToCart = (creditBatch, quantity) => {
    setCart(prev => [...prev, { ...creditBatch, quantity }]);
    console.log('Added to cart:', creditBatch.id, quantity);
  };

  const handlePurchase = (creditBatch) => {
    console.log('Purchasing credits:', creditBatch.id);
    // Implement purchase workflow
  };

  return (
    <div>
      <div className="page-header">
        <h1>Carbon Credit Marketplace</h1>
        <p>Purchase verified blue carbon credits for your offset portfolio</p>
      </div>

      <div className="marketplace-stats">
        <div className="stat-card">
          <h3>Available Credits</h3>
          <span className="stat-number">{availableCredits.reduce((sum, c) => sum + c.credits, 0).toLocaleString()}</span>
          <p className="stat-subtitle">tCO₂ equivalents</p>
        </div>
        <div className="stat-card">
          <h3>Average Price</h3>
          <span className="stat-number">₹{Math.round(availableCredits.reduce((sum, c) => sum + c.price, 0) / availableCredits.length)}</span>
          <p className="stat-subtitle">per tCO₂</p>
        </div>
        <div className="stat-card">
          <h3>Total Market Value</h3>
          <span className="stat-number">₹{availableCredits.reduce((sum, c) => sum + c.totalValue, 0).toLocaleString()}</span>
          <p className="stat-subtitle">available inventory</p>
        </div>
        <div className="stat-card">
          <h3>Active Projects</h3>
          <span className="stat-number">{availableCredits.length}</span>
          <p className="stat-subtitle">offering credits</p>
        </div>
      </div>

      <div className="marketplace-filters">
        <div className="filter-section">
          <h3>Filter Credits</h3>
          <div className="filter-grid">
            <select 
              value={filters.location}
              onChange={(e) => setFilters({...filters, location: e.target.value})}
            >
              <option value="">All Locations</option>
              <option value="gujarat">Gujarat</option>
              <option value="kerala">Kerala</option>
              <option value="west-bengal">West Bengal</option>
            </select>
            
            <select
              value={filters.priceRange}
              onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
            >
              <option value="">All Prices</option>
              <option value="0-25">₹0-25 per tCO₂</option>
              <option value="25-50">₹25-50 per tCO₂</option>
              <option value="50+">₹50+ per tCO₂</option>
            </select>

            <select
              value={filters.standard}
              onChange={(e) => setFilters({...filters, standard: e.target.value})}
            >
              <option value="">All Standards</option>
              <option value="vcs">VCS</option>
              <option value="vcs-ccb">VCS + CCB</option>
              <option value="gold-standard">Gold Standard</option>
            </select>
          </div>
        </div>
      </div>

      <div className="credit-marketplace">
        {availableCredits.map(creditBatch => (
          <div key={creditBatch.id} className="credit-card">
            <div className="credit-header">
              <h3>{creditBatch.projectName}</h3>
              <div className="credit-badges">
                <span className="standard-badge">{creditBatch.standard}</span>
                <span className="vintage-badge">Vintage {creditBatch.vintage}</span>
              </div>
            </div>

            <div className="credit-details">
              <div className="location-info">
                <span className="location-icon">📍</span>
                <span>{creditBatch.location}</span>
              </div>
              
              <div className="credit-metrics">
                <div className="metric">
                  <span className="metric-label">Available</span>
                  <span className="metric-value">{creditBatch.credits.toLocaleString()} tCO₂</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Price</span>
                  <span className="metric-value">₹{creditBatch.price}/tCO₂</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Verified</span>
                  <span className="metric-value">{creditBatch.verificationDate}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Permanence</span>
                  <span className="metric-value">{creditBatch.permanence}</span>
                </div>
              </div>

              <div className="additional-benefits">
                <h4>Co-benefits</h4>
                <div className="benefit-tags">
                  {creditBatch.additionalBenefits.map(benefit => (
                    <span key={benefit} className="benefit-tag">{benefit}</span>
                  ))}
                </div>
              </div>

              <div className="verifier-info">
                <small>Verified by: {creditBatch.verifiedBy}</small>
              </div>
            </div>

            <div className="credit-actions">
              <div className="quantity-selector">
                <input 
                  type="number" 
                  placeholder="Quantity" 
                  max={creditBatch.credits}
                  min="1"
                />
                <span>tCO₂</span>
              </div>
              <button 
                className="btn btn--outline"
                onClick={() => handleAddToCart(creditBatch, 100)}
              >
                Add to Cart
              </button>
              <button 
                className="btn btn--primary"
                onClick={() => handlePurchase(creditBatch)}
              >
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="shopping-cart">
        <h3>Shopping Cart ({cart.length} items)</h3>
        {cart.length > 0 && (
          <div className="cart-summary">
            <p>Total: {cart.reduce((sum, item) => sum + (item.quantity * item.price), 0).toLocaleString()} ₹</p>
            <button className="btn btn--primary btn--lg">Proceed to Checkout</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreditMarketplacePage;
