import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

const ApplicationReviewPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [approving, setApproving] = useState(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/auth/applications`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        console.log('📋 Applications fetched:', data);
        setApplications(data.applications || []);
      } else {
        console.error('❌ Failed to fetch applications:', response.status);
        const error = await response.json();
        alert(`Error: ${error.error}`);
      }
    } catch (error) {
      console.error('❌ Error fetching applications:', error);
      alert('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (applicationId, applicantEmail) => {
    const password = prompt(`Create password for ${applicantEmail}:`);
    if (!password || password.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }

    setApproving(applicationId);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/auth/applications/${applicationId}/approve`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ password })
      });

      if (response.ok) {
        const result = await response.json();
        alert(`✅ Application approved!\n\nCredentials:\nEmail: ${result.credentials.email}\nPassword: ${result.credentials.password}\n\nPlease share these with the user.`);
        
        // Refresh applications list
        fetchApplications();
      } else {
        const error = await response.json();
        alert(`❌ Approval failed: ${error.error}`);
      }
    } catch (error) {
      console.error('❌ Approval error:', error);
      alert('Failed to approve application');
    } finally {
      setApproving(null);
    }
  };

  const handleReject = async (applicationId) => {
    const reason = prompt('Reason for rejection (optional):');
    // TODO: Implement rejection logic
    alert('Rejection feature coming soon');
  };

  if (user.role !== 'NCCR Admin') {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>❌ Access Denied</h2>
        <p>Only NCCR Administrators can access this page.</p>
        <p>Your role: <strong>{user.role}</strong></p>
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>🔄 Loading Applications...</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1>📋 Application Review</h1>
        <p>Review and approve applications for Verifiers and Companies</p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '1rem', 
        marginBottom: '2rem' 
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
          color: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 0.5rem' }}>Total Applications</h3>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{applications.length}</div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #10b981, #059669)',
          color: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 0.5rem' }}>Verifier Apps</h3>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
            {applications.filter(app => app.roleApplied === 'Verifier').length}
          </div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
          color: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 0.5rem' }}>Company Apps</h3>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
            {applications.filter(app => app.roleApplied === 'Buyer/Company').length}
          </div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #f59e0b, #d97706)',
          color: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 0.5rem' }}>Pending Review</h3>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
            {applications.filter(app => app.status === 'Submitted').length}
          </div>
        </div>
      </div>

      {applications.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          background: '#f9f9f9',
          borderRadius: '12px',
          border: '2px dashed #ddd'
        }}>
          <h2>📝 No Applications Found</h2>
          <p>There are currently no pending applications to review.</p>
          <button 
            onClick={fetchApplications}
            style={{
              background: '#3b82f6',
              color: 'white',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              cursor: 'pointer',
              marginTop: '1rem'
            }}
          >
            🔄 Refresh
          </button>
        </div>
      ) : (
        <div>
          <h2>📋 Applications Awaiting Review</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {applications.map((application) => (
              <div key={application._id} style={{
                border: '1px solid #e5e5e5',
                borderRadius: '12px',
                padding: '1.5rem',
                background: '#ffffff',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem', color: '#1f2937' }}>{application.applicantName}</h3>
                    <p style={{ margin: '0 0 0.25rem', color: '#6b7280' }}>{application.applicantEmail}</p>
                    <p style={{ margin: '0', color: '#6b7280' }}>
                      <strong>Role:</strong> {application.roleApplied} | 
                      <strong> Organization:</strong> {application.organization}
                    </p>
                  </div>
                  <div style={{
                    background: application.status === 'Submitted' ? '#fef3c7' : '#e0e7ff',
                    color: application.status === 'Submitted' ? '#92400e' : '#3730a3',
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    fontSize: '0.875rem',
                    fontWeight: '600'
                  }}>
                    {application.status}
                  </div>
                </div>

                {/* Application Details */}
                {application.roleApplied === 'Verifier' && application.verifierApplication && (
                  <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                    <h4 style={{ margin: '0 0 0.75rem', color: '#1f2937' }}>🎓 Verifier Qualifications</h4>
                    <div style={{ display: 'grid', gap: '0.5rem', fontSize: '0.9rem' }}>
                      <p><strong>Qualifications:</strong> {application.verifierApplication.qualifications}</p>
                      <p><strong>Experience:</strong> {application.verifierApplication.experience}</p>
                      <p><strong>Certifications:</strong> {application.verifierApplication.certifications}</p>
                      <p><strong>Expertise:</strong> {Array.isArray(application.verifierApplication.expertise) ? 
                        application.verifierApplication.expertise.join(', ') : 
                        application.verifierApplication.expertise}</p>
                      {application.verifierApplication.previousWork && (
                        <p><strong>Previous Work:</strong> {application.verifierApplication.previousWork}</p>
                      )}
                    </div>
                  </div>
                )}

                {application.roleApplied === 'Buyer/Company' && application.companyApplication && (
                  <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                    <h4 style={{ margin: '0 0 0.75rem', color: '#1f2937' }}>🏢 Company Information</h4>
                    <div style={{ display: 'grid', gap: '0.5rem', fontSize: '0.9rem' }}>
                      <p><strong>Company Size:</strong> {application.companyApplication.companySize}</p>
                      <p><strong>Industry:</strong> {application.companyApplication.industry}</p>
                      <p><strong>Registration Number:</strong> {application.companyApplication.registrationNumber}</p>
                      {application.companyApplication.annualEmissions && (
                        <p><strong>Annual Emissions:</strong> {application.companyApplication.annualEmissions} tCO₂</p>
                      )}
                      {application.companyApplication.sustainabilityGoals && (
                        <p><strong>Sustainability Goals:</strong> {application.companyApplication.sustainabilityGoals}</p>
                      )}
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <button
                    onClick={() => handleApprove(application._id, application.applicantEmail)}
                    disabled={approving === application._id}
                    style={{
                      background: approving === application._id ? '#9ca3af' : '#10b981',
                      color: 'white',
                      border: 'none',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '8px',
                      cursor: approving === application._id ? 'not-allowed' : 'pointer',
                      fontWeight: '600'
                    }}
                  >
                    {approving === application._id ? '⏳ Approving...' : '✅ Approve & Create Account'}
                  </button>
                  
                  <button
                    onClick={() => handleReject(application._id)}
                    style={{
                      background: '#ef4444',
                      color: 'white',
                      border: 'none',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: '600'
                    }}
                  >
                    ❌ Reject
                  </button>
                  
                  <div style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                    Applied: {new Date(application.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationReviewPage;
