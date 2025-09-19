import React from 'react';

const CommunityHubPage = () => {
  const communityMembers = [
    { name: 'Ravi Kumar', role: 'Team Leader', contribution: 150, earnings: 12500 },
    { name: 'Meera Singh', role: 'Field Assistant', contribution: 120, earnings: 10200 },
    { name: 'Arjun Patel', role: 'Data Collector', contribution: 95, earnings: 8100 }
  ];

  return (
    <div>
      <div className="page-header">
        <h1>Community Hub</h1>
        <p>Community participation and reward tracking</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Active Members</h3>
          <span className="stat-number">245</span>
          <p className="stat-subtitle">Participating in projects</p>
        </div>
        <div className="stat-card">
          <h3>Total Earnings</h3>
          <span className="stat-number">₹1,52,000</span>
          <p className="stat-subtitle">Community rewards</p>
        </div>
        <div className="stat-card">
          <h3>Trees Planted</h3>
          <span className="stat-number">15,230</span>
          <p className="stat-subtitle">This month</p>
        </div>
        <div className="stat-card">
          <h3>Survival Rate</h3>
          <span className="stat-number">87%</span>
          <p className="stat-subtitle">Overall success</p>
        </div>
      </div>

      <div className="card">
        <h2>Top Contributors</h2>
        <div className="community-leaderboard">
          {communityMembers.map((member, index) => (
            <div key={member.name} className="member-card">
              <div className="member-rank">#{index + 1}</div>
              <div className="member-info">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
              <div className="member-stats">
                <div className="stat">
                  <span className="stat-value">{member.contribution}</span>
                  <span className="stat-label">Days Active</span>
                </div>
                <div className="stat">
                  <span className="stat-value">₹{member.earnings.toLocaleString()}</span>
                  <span className="stat-label">Earnings</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommunityHubPage;
