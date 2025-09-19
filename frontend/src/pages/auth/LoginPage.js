import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { login, clearError } from '../../store/slices/authSlice';

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      const redirectTo = location.state?.from?.pathname || '/';
      navigate(redirectTo);
    }
  }, [isAuthenticated, navigate, location]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear errors when user starts typing
    if (error) {
      dispatch(clearError());
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      return;
    }

    dispatch(clearError());
    
    const result = await dispatch(login({
      email: formData.email,
      password: formData.password
    }));

    if (login.fulfilled.match(result)) {
      const redirectTo = location.state?.from?.pathname || '/';
      navigate(redirectTo);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Header Section */}
        <div className="login-header">
          <div className="logo-section">
            <div className="logo">
              <div className="logo-icon">🌊</div>
              <div className="logo-text">
                <span className="logo-main">CarbonX</span>
                <span className="logo-sub">Blue Carbon Registry</span>
              </div>
            </div>
          </div>
          <h1>Welcome Back</h1>
          <p>Sign in to access your blue carbon projects and MRV system</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="alert alert--error">
              <span className="alert-icon">⚠️</span>
              <span className="alert-text">{error}</span>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              <span className="label-icon">📧</span>
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your registered email address"
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              <span className="label-icon">🔒</span>
              Password
            </label>
            <div className="password-input-container">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your password"
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" />
              <span className="checkmark"></span>
              Remember me
            </label>
            <Link to="/forgot-password" className="forgot-password-link">
              Forgot Password?
            </Link>
          </div>

          <button 
            type="submit" 
            className={`btn btn--primary btn--full ${loading ? 'btn--loading' : ''}`}
            disabled={loading || !formData.email || !formData.password}
          >
            {loading ? (
              <>
                <span className="btn-spinner"></span>
                Signing In...
              </>
            ) : (
              <>
                <span className="btn-icon">🚀</span>
                Sign In to CarbonX
              </>
            )}
          </button>
        </form>

        {/* Account Types Info */}
        <div className="account-types-info">
          <div className="info-divider">
            <span className="info-divider-text">Account Access Information</span>
          </div>
          
          <div className="access-info-grid">
            <div className="access-info-card">
              <div className="access-icon">⚡</div>
              <div className="access-content">
                <h4>NGO & Communities</h4>
                <p>Direct registration available</p>
                <span className="access-status">Instant Access</span>
              </div>
            </div>

            <div className="access-info-card">
              <div className="access-icon">👥</div>
              <div className="access-content">
                <h4>General Public</h4>
                <p>View public registry and transparency data</p>
                <span className="access-status">Instant Access</span>
              </div>
            </div>

            <div className="access-info-card">
              <div className="access-icon">📋</div>
              <div className="access-content">
                <h4>Companies & Verifiers</h4>
                <p>Application and approval required</p>
                <span className="access-status access-status--pending">Approval Required</span>
              </div>
            </div>

            <div className="access-info-card">
              <div className="access-icon">🏛️</div>
              <div className="access-content">
                <h4>Government Officials</h4>
                <p>NCCR administrators - invitation only</p>
                <span className="access-status access-status--restricted">Invitation Only</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="login-footer">
          <p>
            Don't have an account? 
            <Link to="/register" className="auth-link">
              <span className="link-icon">📝</span>
              Create Account
            </Link>
          </p>
          
          <div className="features-info">
            <div className="feature-item">
              <span className="feature-icon">🌱</span>
              <span>Track Restoration Projects</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🔗</span>
              <span>Blockchain Verified</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📊</span>
              <span>Real-time MRV System</span>
            </div>
          </div>

          <div className="security-notice">
            <div className="security-icon">🔐</div>
            <div className="security-text">
              <strong>Secure Login:</strong> Your data is protected with enterprise-grade security. 
              All transactions are recorded on blockchain for transparency.
            </div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="login-bg">
        <div className="bg-wave wave-1"></div>
        <div className="bg-wave wave-2"></div>
        <div className="bg-wave wave-3"></div>
        <div className="bg-particles"></div>
      </div>
    </div>
  );
};

export default LoginPage;
