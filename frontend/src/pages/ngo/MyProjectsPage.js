import React from 'react';
import { useSelector } from 'react-redux';

const MyProjectsPage = () => {
  const { projects } = useSelector((state) => state.projects);

  return (
    <div>
      <div className="page-header">
        <h1>My Projects</h1>
        <p>Track your restoration projects and their progress</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Active Projects</h3>
          <span className="stat-number">{projects.filter(p => p.status !== 'Completed').length}</span>
          <p className="stat-subtitle">Currently running</p>
        </div>
        <div className="stat-card">
          <h3>Total Credits Earned</h3>
          <span className="stat-number">{projects.reduce((sum, p) => sum + (p.creditsIssued || 0), 0)}</span>
          <p className="stat-subtitle">tCO₂ equivalents</p>
        </div>
        <div className="stat-card">
          <h3>Community Members</h3>
          <span className="stat-number">245</span>
          <p className="stat-subtitle">Total participants</p>
        </div>
        <div className="stat-card">
          <h3>Revenue Generated</h3>
          <span className="stat-number">₹1,52,000</span>
          <p className="stat-subtitle">From carbon credits</p>
        </div>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-header">
              <h3 className="project-title">{project.name}</h3>
              <p className="project-location">{project.location}</p>
            </div>
            
            <div className="project-body">
              <div className="project-meta">
                <span className={`project-status status-${project.status.toLowerCase().replace(/ /g, '-')}`}>
                  {project.status}
                </span>
                <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                  {project.progress}% Complete
                </span>
              </div>
              
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
              
              <div className="project-stats">
                <div className="project-stat">
                  <span className="project-stat-value">{project.area}</span>
                  <span className="project-stat-label">Hectares</span>
                </div>
                <div className="project-stat">
                  <span className="project-stat-value">{project.creditsProjected?.toLocaleString() || 0}</span>
                  <span className="project-stat-label">Credits Projected</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyProjectsPage;
