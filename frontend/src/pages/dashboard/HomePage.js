import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchPublicProjects } from '../../store/slices/projectsSlice';

const HomePage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { projects, loading } = useSelector((state) => state.projects);
  const navigate = useNavigate();

  // Fetch real data when component mounts
  useEffect(() => {
    dispatch(fetchPublicProjects());
  }, [dispatch]);

  // Rest of your component stays the same...
  const stats = {
    totalProjects: projects.length,
    activeProjects: projects.filter(p => p.status !== 'Credit Issuance').length,
    totalCredits: projects.reduce((sum, p) => sum + (p.creditsIssued || 0), 0),
    totalArea: projects.reduce((sum, p) => sum + p.area, 0),
    communitiesEngaged: 23,
    avgProgress: Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / projects.length)
  };


  const features = [
    {
      icon: '🔒',
      title: 'Blockchain Security',
      description: 'Immutable carbon credit registry with smart contract automation'
    },
    {
      icon: '🛰️',
      title: 'Satellite MRV',
      description: 'Real-time monitoring using Google Earth Engine and AI validation'
    },
    {
      icon: '🤝',
      title: 'Community Rewards',
      description: 'Transparent benefit sharing and recognition for local stakeholders'
    },
    {
      icon: '📊',
      title: 'Real-time Analytics',
      description: 'Comprehensive analytics and reporting for all stakeholders'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="page-header">
        <h1>Blockchain-Based Blue Carbon Registry & MRV System</h1>
        <p>Empowering coastal communities through transparent carbon credit management</p>
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button 
            className="btn btn--primary btn--lg"
            onClick={() => navigate('/field-data')}
          >
            Start Data Collection
          </button>
          <button 
            className="btn btn--outline btn--lg"
            onClick={() => navigate('/public-registry')}
          >
            View Projects
          </button>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="card card--featured mb-4">
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>
            Welcome back, {user?.name}! 👋
          </h2>
          <p style={{ opacity: 0.9, fontSize: '1.1rem' }}>
            {user?.role} at {user?.organization}
          </p>
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Projects Active</h3>
          <span className="stat-number">{stats.totalProjects}</span>
          <p className="stat-subtitle">Across 6 coastal states</p>
        </div>
        <div className="stat-card">
          <h3>Carbon Credits Issued</h3>
          <span className="stat-number">{stats.totalCredits.toLocaleString()}</span>
          <p className="stat-subtitle">tCO₂ equivalent</p>
        </div>
        <div className="stat-card">
          <h3>Communities Engaged</h3>
          <span className="stat-number">{stats.communitiesEngaged}</span>
          <p className="stat-subtitle">Local stakeholder groups</p>
        </div>
        <div className="stat-card">
          <h3>Mangrove Area Restored</h3>
          <span className="stat-number">{stats.totalArea}</span>
          <p className="stat-subtitle">hectares of coastal ecosystem</p>
        </div>
      </div>

      {/* Key Features */}
      <div className="card mb-4">
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem', color: 'var(--color-teal-600)' }}>
          Key Features & Benefits
        </h2>
        <div className="feature-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <span className="feature-icon">{feature.icon}</span>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Active Projects */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--color-teal-600)' }}>
            Active Restoration Projects
          </h2>
          <button 
            className="btn btn--outline"
            onClick={() => navigate('/public-registry')}
          >
            View All Projects
          </button>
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
                    <span className="project-stat-value">{project.creditsProjected.toLocaleString()}</span>
                    <span className="project-stat-label">Credits Projected</span>
                  </div>
                </div>
                
                <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                  <strong>Species:</strong> {project.species.join(', ')}
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                  <strong>Community:</strong> {project.community}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Impact Summary */}
      <div className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, var(--color-teal-500) 0%, var(--color-teal-600) 100%)', color: 'white' }}>
        <h2 style={{ marginBottom: '1rem' }}>Environmental Impact</h2>
        <div className="grid grid--3">
          <div>
            <div style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>
              {stats.totalCredits.toLocaleString()}
            </div>
            <div style={{ opacity: 0.9 }}>tCO₂ Sequestered</div>
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>
              {stats.totalArea}
            </div>
            <div style={{ opacity: 0.9 }}>Hectares Restored</div>
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>
              4
            </div>
            <div style={{ opacity: 0.9 }}>Mangrove Species</div>
          </div>
        </div>
        <p style={{ marginTop: '2rem', opacity: 0.9, fontSize: '1.1rem' }}>
          Supporting India's Net Zero commitments and coastal community livelihoods
        </p>
      </div>
    </div>
  );
};

export default HomePage;
