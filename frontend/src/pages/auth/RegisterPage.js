import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { register, clearError } from '../../store/slices/authSlice';

const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  const [registrationType, setRegistrationType] = useState('public');
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
    organization: '',
    location: '',
    phoneNumber: '',
    specialization: ''
  });

  const [applicationData, setApplicationData] = useState({
    // Verifier fields
    qualifications: '',
    certifications: '',
    experience: '',
    expertise: '',
    previousWork: '',
    
    // Company fields
    companySize: '',
    industry: '',
    annualEmissions: '',
    sustainabilityGoals: '',
    registrationNumber: '',
    website: '',
    taxId: ''
  });

  const [formErrors, setFormErrors] = useState({});
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);

  // PUBLIC ROLES - Instant access
  const publicRoles = [
    { 
      value: 'NGO/Community/Panchayat', 
      label: 'NGO/Community/Panchayat', 
      icon: '🏘️',
      description: 'Create and manage blue carbon restoration projects',
      features: ['Project Creation', 'Field Data Collection', 'Community Management', 'Revenue Tracking'],
      access: 'Instant access after registration'
    },
    { 
      value: 'General Public', 
      label: 'General Public', 
      icon: '👥',
      description: 'View public registry and transparency data',
      features: ['Public Registry Access', 'Impact Tracking', 'Transparency Reports', 'Educational Content'],
      access: 'Instant access after registration'
    }
  ];

  // APPLICATION-BASED ROLES - Require approval
  const applicationRoles = [
    { 
      value: 'Verifier', 
      label: 'Professional Verifier', 
      icon: '✅',
      description: 'Verify field data and issue MRV certificates',
      features: ['Data Verification', 'MRV Certification', 'Satellite Analysis', 'AI-powered Anomaly Detection'],
      access: 'Requires NCCR approval and qualification review',
      type: 'verifier',
      requirements: ['Professional qualifications', 'Relevant experience', 'Technical expertise', 'Reference verification']
    },
    { 
      value: 'Buyer/Company', 
      label: 'Corporate Buyer', 
      icon: '🏢',
      description: 'Purchase verified carbon credits for offsetting',
      features: ['Credit Marketplace', 'ESG Reporting', 'Portfolio Management', 'Impact Tracking'],
      access: 'Requires company verification and KYC compliance',
      type: 'company',
      requirements: ['Company registration', 'Business license', 'KYC compliance', 'Sustainability goals']
    }
  ];

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const validateStep = (step) => {
    const errors = {};

    if (step === 1) {
      if (!formData.name.trim()) errors.name = 'Full name is required';
      if (!formData.email.trim()) errors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Please enter a valid email address';
      
      if (!formData.password) errors.password = 'Password is required';
      else if (formData.password.length < 6) errors.password = 'Password must be at least 6 characters';
      else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
        errors.password = 'Password must contain uppercase, lowercase, and number';
      }
      
      if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = 'Passwords do not match';
      }
    }

    if (step === 2) {
      if (!formData.role) errors.role = 'Please select a role';
      if (!formData.organization.trim()) errors.organization = 'Organization is required';
      if (!formData.location.trim()) errors.location = 'Location is required';
    }

    if (step === 3 && registrationType === 'application') {
      if (formData.role === 'Verifier') {
        if (!applicationData.qualifications.trim()) errors.qualifications = 'Qualifications are required';
        if (!applicationData.experience.trim()) errors.experience = 'Experience details are required';
        if (!applicationData.expertise.trim()) errors.expertise = 'Areas of expertise are required';
      } else if (formData.role === 'Buyer/Company') {
        if (!applicationData.companySize) errors.companySize = 'Company size is required';
        if (!applicationData.industry) errors.industry = 'Industry is required';
        if (!applicationData.registrationNumber.trim()) errors.registrationNumber = 'Registration number is required';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (['qualifications', 'certifications', 'experience', 'expertise', 'previousWork', 'companySize', 'industry', 'annualEmissions', 'sustainabilityGoals', 'registrationNumber', 'website', 'taxId'].includes(name)) {
      setApplicationData({
        ...applicationData,
        [name]: value
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }

    // Clear field-specific error
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: '' });
    }
    if (error) dispatch(clearError());
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep(currentStep)) return;

    dispatch(clearError());
    
    if (registrationType === 'public') {
      // Direct registration for public roles
      const result = await dispatch(register({
        ...formData,
        specialization: formData.specialization.split(',').map(s => s.trim()).filter(Boolean)
      }));

      if (register.fulfilled.match(result)) {
        navigate('/');
      }
    } else {
      // Application submission for restricted roles
      try {
        const roleType = applicationRoles.find(r => r.value === formData.role)?.type;
        
        const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/auth/apply/${roleType}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...formData,
            applicationData,
            specialization: formData.specialization.split(',').map(s => s.trim()).filter(Boolean)
          })
        });

        if (response.ok) {
          const result = await response.json();
          setApplicationSubmitted(true);
        } else {
          const errorData = await response.json();
          setFormErrors({ submit: errorData.error });
        }
      } catch (error) {
        setFormErrors({ submit: 'Application submission failed. Please try again.' });
      }
    }
  };

  // Show application success message
  if (applicationSubmitted) {
    return (
      <div className="register-container">
        <div className="register-card">
          <div className="success-message-container">
            <div className="success-icon">✅</div>
            <h1>Application Submitted Successfully!</h1>
            <p>Thank you for applying to join CarbonX as a {formData.role}.</p>
            
            <div className="next-steps">
              <h3>What happens next?</h3>
              <ol>
                <li>🔍 <strong>Review Process:</strong> NCCR administrators will review your application within 3-5 business days</li>
                <li>📧 <strong>Email Notification:</strong> You'll receive an email with the review decision</li>
                <li>✅ <strong>Account Creation:</strong> If approved, we'll create your account and send login credentials</li>
                <li>🚀 <strong>Platform Access:</strong> Start using CarbonX with full {formData.role} privileges</li>
              </ol>
            </div>

            <div className="contact-info">
              <p><strong>Questions?</strong> Contact our support team at <a href="mailto:support@carbonx.org">support@carbonx.org</a></p>
            </div>

            <Link to="/login" className="btn btn--primary btn--lg">
              Return to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentRoles = registrationType === 'public' ? publicRoles : applicationRoles;
  const selectedRole = currentRoles.find(r => r.value === formData.role);
  const totalSteps = registrationType === 'public' ? 2 : 3;

  return (
    <div className="register-container">
      <div className="register-card">
        {/* Header */}
        <div className="register-header">
          <div className="logo-section">
            <div className="logo">
              <div className="logo-icon">🌊</div>
              <div className="logo-text">
                <span className="logo-main">CarbonX</span>
                <span className="logo-sub">Blue Carbon Registry</span>
              </div>
            </div>
          </div>
          <h1>Join CarbonX</h1>
          <p>Create your account and start your journey in blue carbon restoration</p>

          {/* Progress Indicator */}
          <div className="progress-indicator">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              ></div>
            </div>
            <div className="progress-steps">
              {Array.from({ length: totalSteps }, (_, i) => (
                <div 
                  key={i + 1} 
                  className={`progress-step ${currentStep >= i + 1 ? 'progress-step--active' : ''}`}
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Registration Type Selection - Step 0 */}
        {currentStep === 1 && !formData.role && (
          <div className="registration-type-selector">
            <h2>Choose Account Type</h2>
            <div className="type-options">
              <button
                type="button"
                className={`type-option ${registrationType === 'public' ? 'type-option--active' : ''}`}
                onClick={() => {
                  setRegistrationType('public');
                  setFormData({ ...formData, role: '' });
                }}
              >
                <div className="type-icon">⚡</div>
                <div className="type-info">
                  <div className="type-title">Instant Access</div>
                  <div className="type-description">For NGOs, communities, and general public</div>
                  <div className="type-badge">Immediate Registration</div>
                </div>
              </button>

              <button
                type="button"
                className={`type-option ${registrationType === 'application' ? 'type-option--active' : ''}`}
                onClick={() => {
                  setRegistrationType('application');
                  setFormData({ ...formData, role: '' });
                }}
              >
                <div className="type-icon">📋</div>
                <div className="type-info">
                  <div className="type-title">Professional Application</div>
                  <div className="type-description">For verifiers and companies</div>
                  <div className="type-badge type-badge--application">Requires Approval</div>
                </div>
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="register-form">
          {(error || formErrors.submit) && (
            <div className="alert alert--error">
              <span className="alert-icon">⚠️</span>
              <span className="alert-text">{error || formErrors.submit}</span>
            </div>
          )}

          {/* Step 1: Basic Information */}
          {currentStep === 1 && formData.role && (
            <div className="form-section">
              <h3 className="form-section-title">
                <span className="section-icon">👤</span>
                Personal Information
              </h3>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-input ${formErrors.name ? 'form-input--error' : ''}`}
                    placeholder="Enter your full name"
                  />
                  {formErrors.name && <span className="form-error">{formErrors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-input ${formErrors.email ? 'form-input--error' : ''}`}
                    placeholder="Enter your email address"
                  />
                  {formErrors.email && <span className="form-error">{formErrors.email}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="password" className="form-label">Password *</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`form-input ${formErrors.password ? 'form-input--error' : ''}`}
                    placeholder="Create a strong password"
                  />
                  {formErrors.password && <span className="form-error">{formErrors.password}</span>}
                  <small className="form-help">Must contain uppercase, lowercase, and number</small>
                </div>

                <div className="form-group">
                  <label htmlFor="confirmPassword" className="form-label">Confirm Password *</label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`form-input ${formErrors.confirmPassword ? 'form-input--error' : ''}`}
                    placeholder="Confirm your password"
                  />
                  {formErrors.confirmPassword && <span className="form-error">{formErrors.confirmPassword}</span>}
                </div>
              </div>
            </div>
          )}

          {/* Step 1 Alternative: Role Selection */}
          {currentStep === 1 && !formData.role && (
            <div className="form-section">
              <h3 className="form-section-title">
                <span className="section-icon">🎯</span>
                {registrationType === 'public' ? 'Public Roles' : 'Professional Roles'}
              </h3>

              <div className="role-selection">
                {currentRoles.map((role) => (
                  <label
                    key={role.value}
                    className={`role-card ${formData.role === role.value ? 'role-card--selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={role.value}
                      checked={formData.role === role.value}
                      onChange={handleChange}
                      className="role-input"
                    />
                    <div className="role-content">
                      <div className="role-icon">{role.icon}</div>
                      <div className="role-info">
                        <div className="role-title">{role.label}</div>
                        <div className="role-description">{role.description}</div>
                        <div className="role-features">
                          {role.features?.map(feature => (
                            <span key={feature} className="feature-tag">{feature}</span>
                          ))}
                        </div>
                        <div className="role-access">{role.access}</div>
                        {role.requirements && (
                          <div className="role-requirements">
                            <strong>Requirements:</strong> {role.requirements.join(', ')}
                          </div>
                        )}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
              {formErrors.role && <span className="form-error">{formErrors.role}</span>}
            </div>
          )}

          {/* Step 2: Organization Information */}
          {currentStep === 2 && (
            <div className="form-section">
              <h3 className="form-section-title">
                <span className="section-icon">🏢</span>
                Organization Details
              </h3>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="organization" className="form-label">Organization *</label>
                  <input
                    type="text"
                    id="organization"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className={`form-input ${formErrors.organization ? 'form-input--error' : ''}`}
                    placeholder="Your organization or company name"
                  />
                  {formErrors.organization && <span className="form-error">{formErrors.organization}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="location" className="form-label">Location *</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className={`form-input ${formErrors.location ? 'form-input--error' : ''}`}
                    placeholder="City, State, Country"
                  />
                  {formErrors.location && <span className="form-error">{formErrors.location}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phoneNumber" className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="specialization" className="form-label">Specialization</label>
                  <input
                    type="text"
                    id="specialization"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Your areas of expertise (comma separated)"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Application-specific Information */}
          {currentStep === 3 && registrationType === 'application' && selectedRole && (
            <div className="form-section">
              <h3 className="form-section-title">
                <span className="section-icon">📋</span>
                {selectedRole.value === 'Verifier' ? 'Verifier Qualifications' : 'Company Information'}
              </h3>

              {selectedRole.value === 'Verifier' && (
                <>
                  <div className="form-group">
                    <label htmlFor="qualifications" className="form-label">Educational Qualifications *</label>
                    <textarea
                      id="qualifications"
                      name="qualifications"
                      value={applicationData.qualifications}
                      onChange={handleChange}
                      className={`form-input ${formErrors.qualifications ? 'form-input--error' : ''}`}
                      placeholder="Your educational background, degrees, and certifications"
                      rows={3}
                    />
                    {formErrors.qualifications && <span className="form-error">{formErrors.qualifications}</span>}
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="experience" className="form-label">Professional Experience *</label>
                      <textarea
                        id="experience"
                        name="experience"
                        value={applicationData.experience}
                        onChange={handleChange}
                        className={`form-input ${formErrors.experience ? 'form-input--error' : ''}`}
                        placeholder="Years of experience and relevant work history"
                        rows={3}
                      />
                      {formErrors.experience && <span className="form-error">{formErrors.experience}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="certifications" className="form-label">Professional Certifications</label>
                      <input
                        type="text"
                        id="certifications"
                        name="certifications"
                        value={applicationData.certifications}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="Professional certifications and licenses"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="expertise" className="form-label">Areas of Expertise *</label>
                    <input
                      type="text"
                      id="expertise"
                      name="expertise"
                      value={applicationData.expertise}
                      onChange={handleChange}
                      className={`form-input ${formErrors.expertise ? 'form-input--error' : ''}`}
                      placeholder="e.g., Remote Sensing, Marine Ecology, Carbon Accounting"
                    />
                    {formErrors.expertise && <span className="form-error">{formErrors.expertise}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="previousWork" className="form-label">Previous Verification Work</label>
                    <textarea
                      id="previousWork"
                      name="previousWork"
                      value={applicationData.previousWork}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Describe any previous verification or audit work"
                      rows={3}
                    />
                  </div>
                </>
              )}

              {selectedRole.value === 'Buyer/Company' && (
                <>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="companySize" className="form-label">Company Size *</label>
                      <select
                        id="companySize"
                        name="companySize"
                        value={applicationData.companySize}
                        onChange={handleChange}
                        className={`form-input ${formErrors.companySize ? 'form-input--error' : ''}`}
                      >
                        <option value="">Select company size</option>
                        <option value="Startup (1-10)">Startup (1-10 employees)</option>
                        <option value="Small (11-50)">Small (11-50 employees)</option>
                        <option value="Medium (51-200)">Medium (51-200 employees)</option>
                        <option value="Large (201-1000)">Large (201-1000 employees)</option>
                        <option value="Enterprise (1000+)">Enterprise (1000+ employees)</option>
                      </select>
                      {formErrors.companySize && <span className="form-error">{formErrors.companySize}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="industry" className="form-label">Industry *</label>
                      <select
                        id="industry"
                        name="industry"
                        value={applicationData.industry}
                        onChange={handleChange}
                        className={`form-input ${formErrors.industry ? 'form-input--error' : ''}`}
                      >
                        <option value="">Select industry</option>
                        <option value="Technology">Technology</option>
                        <option value="Manufacturing">Manufacturing</option>
                        <option value="Energy">Energy & Utilities</option>
                        <option value="Finance">Financial Services</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Transportation">Transportation & Logistics</option>
                        <option value="Retail">Retail & Consumer Goods</option>
                        <option value="Mining">Mining & Resources</option>
                        <option value="Agriculture">Agriculture & Food</option>
                        <option value="Other">Other</option>
                      </select>
                      {formErrors.industry && <span className="form-error">{formErrors.industry}</span>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="registrationNumber" className="form-label">Company Registration Number *</label>
                      <input
                        type="text"
                        id="registrationNumber"
                        name="registrationNumber"
                        value={applicationData.registrationNumber}
                        onChange={handleChange}
                        className={`form-input ${formErrors.registrationNumber ? 'form-input--error' : ''}`}
                        placeholder="Company registration or incorporation number"
                      />
                      {formErrors.registrationNumber && <span className="form-error">{formErrors.registrationNumber}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="taxId" className="form-label">Tax ID/GST Number</label>
                      <input
                        type="text"
                        id="taxId"
                        name="taxId"
                        value={applicationData.taxId}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="Tax identification or GST number"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="annualEmissions" className="form-label">Annual Emissions (tCO₂)</label>
                      <input
                        type="number"
                        id="annualEmissions"
                        name="annualEmissions"
                        value={applicationData.annualEmissions}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="Estimated annual carbon footprint"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="website" className="form-label">Company Website</label>
                      <input
                        type="url"
                        id="website"
                        name="website"
                        value={applicationData.website}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="https://www.yourcompany.com"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="sustainabilityGoals" className="form-label">Sustainability Goals</label>
                    <textarea
                      id="sustainabilityGoals"
                      name="sustainabilityGoals"
                      value={applicationData.sustainabilityGoals}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Describe your company's carbon neutrality targets and sustainability initiatives"
                      rows={4}
                    />
                  </div>
                </>
              )}
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="form-navigation">
            {currentStep > 1 && (
              <button 
                type="button" 
                className="btn btn--outline btn--lg"
                onClick={handleBack}
              >
                <span className="btn-icon">←</span>
                Back
              </button>
            )}

            {currentStep < totalSteps ? (
              <button 
                type="button" 
                className="btn btn--primary btn--lg"
                onClick={handleNext}
                disabled={!formData.role && currentStep === 1}
              >
                Next
                <span className="btn-icon">→</span>
              </button>
            ) : (
              <button 
                type="submit" 
                className={`btn btn--primary btn--lg ${loading ? 'btn--loading' : ''}`}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="btn-spinner"></span>
                    {registrationType === 'public' ? 'Creating Account...' : 'Submitting Application...'}
                  </>
                ) : (
                  <>
                    <span className="btn-icon">
                      {registrationType === 'public' ? '🚀' : '📋'}
                    </span>
                    {registrationType === 'public' ? 'Create Account' : 'Submit Application'}
                  </>
                )}
              </button>
            )}
          </div>

          {/* Application Note */}
          {registrationType === 'application' && currentStep === totalSteps && (
            <div className="application-note">
              <div className="note-icon">ℹ️</div>
              <div className="note-text">
                <strong>Application Review:</strong> Your application will be reviewed by NCCR administrators within 3-5 business days. 
                You'll receive an email with login credentials once approved.
              </div>
            </div>
          )}
        </form>

        {/* Footer */}
        <div className="register-footer">
          <p>
            Already have an account? 
            <Link to="/login" className="auth-link">
              <span className="link-icon">🔑</span>
              Sign In
            </Link>
          </p>

          <div className="government-access-note">
            <div className="gov-note-icon">🏛️</div>
            <div className="gov-note-text">
              <strong>Government Officials:</strong> NCCR administrators access is invitation-only. 
              Contact your department IT administrator for secure access.
            </div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="register-bg">
        <div className="bg-wave wave-1"></div>
        <div className="bg-wave wave-2"></div>
        <div className="bg-wave wave-3"></div>
        <div className="bg-particles"></div>
      </div>
    </div>
  );
};

export default RegisterPage;
