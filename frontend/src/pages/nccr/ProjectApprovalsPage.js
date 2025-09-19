import React, { useState } from 'react';

const ProjectApprovalsPage = () => {
  const [pendingApprovals, setPendingApprovals] = useState([
    {
      id: 'PRJ-001',
      name: 'Sundarbans Mangrove Extension',
      submittedBy: 'Sundarbans Environmental Foundation',
      location: 'West Bengal, India',
      area: 200,
      estimatedCredits: 3800,
      submissionDate: '2024-09-12',
      status: 'Under Review',
      documents: ['project-proposal.pdf', 'environmental-assessment.pdf', 'community-agreement.pdf']
    },
    {
      id: 'PRJ-002',
      name: 'Gujarat Coastal Restoration',
      submittedBy: 'Gujarat Marine Conservation Trust',
      location: 'Gujarat, India', 
      area: 150,
      estimatedCredits: 2850,
      submissionDate: '2024-09-10',
      status: 'Pending Review',
      documents: ['project-proposal.pdf', 'feasibility-study.pdf']
    }
  ]);

  const handleApprove = (projectId) => {
    setPendingApprovals(prev => 
      prev.map(p => p.id === projectId ? {...p, status: 'Approved'} : p)
    );
    console.log('Project approved:', projectId);
  };

  const handleReject = (projectId) => {
    setPendingApprovals(prev => 
      prev.map(p => p.id === projectId ? {...p, status: 'Rejected'} : p)
    );
    console.log('Project rejected:', projectId);
  };

  const handleRequestInfo = (projectId) => {
    console.log('Requesting additional information for:', projectId);
  };

  return (
    <div>
      <div className="page-header">
        <h1>Project Approval Center</h1>
        <p>Review and approve blue carbon restoration projects</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Pending Approvals</h3>
          <span className="stat-number">{pendingApprovals.filter(p => p.status === 'Pending Review').length}</span>
          <p className="stat-subtitle">Awaiting review</p>
        </div>
        <div className="stat-card">
          <h3>Approved This Month</h3>
          <span className="stat-number">8</span>
          <p className="stat-subtitle">Projects approved</p>
        </div>
        <div className="stat-card">
          <h3>Total Active Projects</h3>
          <span className="stat-number">24</span>
          <p className="stat-subtitle">Currently running</p>
        </div>
        <div className="stat-card">
          <h3>Average Processing Time</h3>
          <span className="stat-number">5.2</span>
          <p className="stat-subtitle">days</p>
        </div>
      </div>

      <div className="card">
        <h2>Pending Project Approvals</h2>
        
        <div className="approval-list">
          {pendingApprovals.map(project => (
            <div key={project.id} className="approval-card">
              <div className="approval-header">
                <div>
                  <h3>{project.name}</h3>
                  <p>Submitted by: {project.submittedBy} | ID: {project.id}</p>
                </div>
                <div className={`status-badge status-${project.status.replace(' ', '-').toLowerCase()}`}>
                  {project.status}
                </div>
              </div>

              <div className="project-details">
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Location</span>
                    <span className="detail-value">{project.location}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Area</span>
                    <span className="detail-value">{project.area} hectares</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Estimated Credits</span>
                    <span className="detail-value">{project.estimatedCredits.toLocaleString()} tCO₂</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Submitted</span>
                    <span className="detail-value">{project.submissionDate}</span>
                  </div>
                </div>
              </div>

              <div className="documents-section">
                <h4>Submitted Documents</h4>
                <div className="document-list">
                  {project.documents.map(doc => (
                    <span key={doc} className="document-tag">{doc}</span>
                  ))}
                </div>
              </div>

              <div className="approval-actions">
                <button 
                  className="btn btn--primary"
                  onClick={() => handleApprove(project.id)}
                  disabled={project.status !== 'Pending Review'}
                >
                  ✅ Approve Project
                </button>
                <button 
                  className="btn btn--warning"
                  onClick={() => handleRequestInfo(project.id)}
                >
                  📋 Request Info
                </button>
                <button 
                  className="btn btn--danger"
                  onClick={() => handleReject(project.id)}
                  disabled={project.status !== 'Pending Review'}
                >
                  ❌ Reject Project
                </button>
                <button className="btn btn--outline">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectApprovalsPage;
