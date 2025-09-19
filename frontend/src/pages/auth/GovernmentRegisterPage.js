import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const GovernmentRegisterPage = () => {
  const navigate = useNavigate();
  const { token } = useParams();
  
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
    name: '',
    department: '',
    designation: '',
    employeeId: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/auth/register/government/${token}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const result = await response.json();
        
        // Store token and user data
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
        
        alert('✅ Government account activated successfully!');
        navigate('/');
      } else {
        const errorData = await response.json();
        setError(errorData.error || 'Registration failed');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    }

    setLoading(false);
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <div className="register-header">
          <div className="logo-section">
            <div className="logo">
              <div className="logo-icon">🏛️</div>
              <div className="logo-text">
                <span className="logo-main">NCCR</span>
                <span className="logo-sub">Government Access</span>
              </div>
            </div>
          </div>
          <h1>Activate Government Account</h1>
          <p>Complete your NCCR administrator account setup</p>
        </div>

        <form onSubmit={handleSubmit} className="register-form">
          {error && (
            <div className="alert alert--error">
              <span className="alert-icon">⚠️</span>
              <span className="alert-text">{error}</span>
            </div>
          )}

          <div className="form-section">
            <h3 className="form-section-title">
              <span className="section-icon">🔐</span>
              Security Setup
            </h3>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="password" className="form-label">Password *</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Create a strong password"
                  minLength="8"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">Confirm Password *</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Confirm your password"
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">
              <span className="section-icon">👤</span>
              Personal Information
            </h3>

            <div className="form-group">
              <label htmlFor="name" className="form-label">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                placeholder="Your full name"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="department" className="form-label">Department *</label>
                <input
                  type="text"
                  id="department"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Ministry/Department name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="designation" className="form-label">Designation *</label>
                <input
                  type="text"
                  id="designation"
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Your official designation"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="employeeId" className="form-label">Employee ID *</label>
              <input
                type="text"
                id="employeeId"
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                className="form-input"
                placeholder="Government employee ID"
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            className={`btn btn--primary btn--full btn--large ${loading ? 'btn--loading' : ''}`}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="btn-spinner"></span>
                Activating Account...
              </>
            ) : (
              <>
                <span className="btn-icon">🚀</span>
                Activate Account
              </>
            )}
          </button>
        </form>

        <div className="register-footer">
          <div className="security-note">
            <div className="note-icon">🔒</div>
            <div className="note-text">
              <strong>Security Notice:</strong> This is a government-only registration. 
              Your account will have full NCCR administrator privileges.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GovernmentRegisterPage;
