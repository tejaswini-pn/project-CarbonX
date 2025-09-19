import React, { useState } from 'react';
import { useSelector } from 'react-redux';

const InviteOfficerPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [inviteData, setInviteData] = useState({
    email: '',
    department: '',
    designation: '',
    clearanceLevel: 'L1'
  });
  const [loading, setLoading] = useState(false);
  const [invitationResult, setInvitationResult] = useState(null);

  const handleChange = (e) => {
    setInviteData({
      ...inviteData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/auth/invite/government`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          email: inviteData.email,
          organization: `${inviteData.department} - ${inviteData.designation}`,
          department: inviteData.department,
          designation: inviteData.designation,
          clearanceLevel: inviteData.clearanceLevel
        })
      });

      if (response.ok) {
        const result = await response.json();
        setInvitationResult({
          success: true,
          invitationLink: result.invitationLink,
          expiresAt: result.expiresAt
        });
        setInviteData({ email: '', department: '', designation: '', clearanceLevel: 'L1' });
      } else {
        const error = await response.json();
        setInvitationResult({
          success: false,
          error: error.error
        });
      }
    } catch (error) {
      setInvitationResult({
        success: false,
        error: 'Failed to send invitation'
      });
    }

    setLoading(false);
  };

  // Only NCCR Admins can access this
  if (user.role !== 'NCCR Admin') {
    return <div>Access denied. Only NCCR Administrators can invite government officers.</div>;
  }

  return (
    <div>
      <div className="page-header">
        <h1>Invite Government Officer</h1>
        <p>Send secure invitation to new NCCR administrators</p>
      </div>

      <div className="card">
        <h2>Officer Invitation</h2>
        
        <form onSubmit={handleSubmit} className="invite-form">
          {invitationResult && (
            <div className={`alert ${invitationResult.success ? 'alert--success' : 'alert--error'}`}>
              {invitationResult.success ? (
                <div>
                  <p><strong>✅ Invitation sent successfully!</strong></p>
                  <p><strong>Invitation Link:</strong></p>
                  <code className="invitation-link">{invitationResult.invitationLink}</code>
                  <p><small>⏰ Expires: {new Date(invitationResult.expiresAt).toLocaleDateString()}</small></p>
                </div>
              ) : (
                <p>❌ {invitationResult.error}</p>
              )}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              <span className="label-icon">📧</span>
              Official Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={inviteData.email}
              onChange={handleChange}
              className="form-input"
              placeholder="officer@nccr.gov.in"
              required
            />
            <small className="form-help">Use official government email only</small>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="department" className="form-label">
                <span className="label-icon">🏢</span>
                Department
              </label>
              <select
                id="department"
                name="department"
                value={inviteData.department}
                onChange={handleChange}
                className="form-input"
                required
              >
                <option value="">Select Department</option>
                <option value="Ministry of Environment, Forest and Climate Change">MoEF&CC</option>
                <option value="Central Pollution Control Board">CPCB</option>
                <option value="Forest Research Institute">FRI</option>
                <option value="National Remote Sensing Centre">NRSC</option>
                <option value="Indian Space Research Organisation">ISRO</option>
                <option value="Other Government Department">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="designation" className="form-label">
                <span className="label-icon">👤</span>
                Designation
              </label>
              <input
                type="text"
                id="designation"
                name="designation"
                value={inviteData.designation}
                onChange={handleChange}
                className="form-input"
                placeholder="Joint Secretary / Director / Scientist"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="clearanceLevel" className="form-label">
              <span className="label-icon">🔐</span>
              Security Clearance Level
            </label>
            <select
              id="clearanceLevel"
              name="clearanceLevel"
              value={inviteData.clearanceLevel}
              onChange={handleChange}
              className="form-input"
            >
              <option value="L1">L1 - Basic Access</option>
              <option value="L2">L2 - Advanced Access</option>
              <option value="L3">L3 - Full System Access</option>
            </select>
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              className={`btn btn--primary ${loading ? 'btn--loading' : ''}`}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="btn-spinner"></span>
                  Sending Invitation...
                </>
              ) : (
                <>
                  <span className="btn-icon">📨</span>
                  Send Invitation
                </>
              )}
            </button>
          </div>
        </form>

        <div className="invitation-info">
          <h3>Invitation Process</h3>
          <ol>
            <li>🔐 Secure invitation link will be generated</li>
            <li>📧 Send the link to the officer via secure email</li>
            <li>⏰ Officer has 7 days to accept the invitation</li>
            <li>✅ Officer sets up their password and completes profile</li>
            <li>🚀 Full NCCR admin access is granted</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default InviteOfficerPage;
