const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const Application = require('../models/Application');
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'your_secure_jwt_secret_key_here';

// ================================
// PUBLIC REGISTRATION (NGO/Community, General Public)
// ================================
router.post('/register', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('name').trim().notEmpty(),
  body('role').isIn(['NGO/Community/Panchayat', 'General Public']),
  body('organization').trim().notEmpty(),
  body('location').trim().notEmpty()
], async (req, res) => {
  try {
    console.log('📝 Direct registration:', req.body.email, '| Role:', req.body.role);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: 'Validation failed', details: errors.array() });
    }
    const { email, password, name, role, organization, location, phoneNumber, specialization } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('❌ User already exists:', email);
      return res.status(400).json({ error: 'User with this email already exists' });
    }
    const user = new User({
      email, password, name, role, organization, location, phoneNumber,
      specialization: Array.isArray(specialization) ? specialization : 
                     (typeof specialization === 'string' ? specialization.split(',').map(s => s.trim()) : [])
    });
    await user.save();
    console.log('✅ User registered successfully:', email);
    const token = jwt.sign(
      { userId: user._id, role: user.role, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    res.status(201).json({
      message: 'Registration successful',
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
        organization: user.organization,
        accountStatus: user.accountStatus,
        permissions: user.permissions
      }
    });
  } catch (error) {
    console.error('❌ Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// ================================
// APPLICATION-BASED REGISTRATION (Verifier, Company)
// ================================
router.post('/apply/:roleType', [
  body('email').isEmail().normalizeEmail(),
  body('name').trim().notEmpty(),
  body('organization').trim().notEmpty(),
  body('location').trim().notEmpty()
], async (req, res) => {
  try {
    const { roleType } = req.params;
    if (!['verifier', 'company'].includes(roleType)) {
      return res.status(400).json({ error: 'Invalid application type' });
    }
    console.log('📋 Application received:', roleType, '| Email:', req.body.email);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: 'Validation failed', details: errors.array() });
    }
    const roleMap = {
      'verifier': 'Verifier',
      'company': 'Buyer/Company'
    };
    const { email, name, organization, location, phoneNumber, applicationData } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }
    const existingApp = await Application.findOne({ applicantEmail: email });
    if (existingApp) {
      return res.status(400).json({ error: 'Application already submitted' });
    }
    const application = new Application({
      applicantEmail: email,
      applicantName: name,
      roleApplied: roleMap[roleType],
      organization,
      location,
      phoneNumber
    });
    if (roleType === 'verifier') {
      application.verifierApplication = {
        qualifications: applicationData?.qualifications || '',
        certifications: applicationData?.certifications || '',
        experience: applicationData?.experience || '',
        expertise: applicationData?.expertise ? applicationData.expertise.split(',').map(s => s.trim()) : [],
        previousWork: applicationData?.previousWork || ''
      };
    } else {
      application.companyApplication = {
        companyName: organization,
        companySize: applicationData?.companySize || '',
        industry: applicationData?.industry || '',
        annualEmissions: applicationData?.annualEmissions || 0,
        sustainabilityGoals: applicationData?.sustainabilityGoals || '',
        registrationNumber: applicationData?.registrationNumber || '',
        taxId: applicationData?.taxId || '',
        website: applicationData?.website || ''
      };
    }
    await application.save();
    console.log('✅ Application submitted:', email, '| Role:', roleMap[roleType]);
    res.status(201).json({
      message: 'Application submitted successfully',
      applicationId: application._id,
      status: 'Under Review',
      note: 'Your application will be reviewed by NCCR administrators. You will receive an email once approved.'
    });
  } catch (error) {
    console.error('❌ Application submission error:', error);
    res.status(500).json({ error: 'Application submission failed' });
  }
});

// ================================
// LOGIN ROUTE
// ================================
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty()
], async (req, res) => {
  try {
    console.log('🔐 Login attempt:', req.body.email);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: 'Validation failed', details: errors.array() });
    }
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      console.log('❌ User not found:', email);
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    if (!user.canLogin()) {
      let message = 'Account access denied.';
      switch (user.accountStatus) {
        case 'Pending': message = 'Your account is pending approval. Please wait for admin verification.'; break;
        case 'Suspended': message = 'Your account has been suspended. Contact administrator.'; break;
        case 'Rejected': message = 'Your account application was rejected.'; break;
        case 'Under Review': message = 'Your account is under review. Please wait for approval.'; break;
      }
      console.log('❌ Account cannot login:', email, user.accountStatus);
      return res.status(403).json({ error: message });
    }
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      console.log('❌ Invalid password for:', email);
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    user.lastLogin = new Date();
    user.loginCount += 1;
    await user.save();
    console.log('✅ Login successful:', email);
    const token = jwt.sign(
      { userId: user._id, role: user.role, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
        organization: user.organization,
        accountStatus: user.accountStatus,
        permissions: user.permissions
      }
    });
  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// ================================
// ADMIN AUTH MIDDLEWARE
// ================================
const auth = async (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader) return res.status(401).json({ error: 'Access denied. No token provided.' });
    const token = authHeader.replace('Bearer ', '');
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.userId);
    if (!user || !user.canLogin()) return res.status(401).json({ error: 'Access denied. Account inactive or not verified.' });
    req.userId = decoded.userId;
    req.userRole = decoded.role;
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Access denied. Invalid token.' });
  }
};

// ================================
// GET APPLICATIONS (ADMIN ONLY)
// ================================
router.get('/applications', auth, async (req, res) => {
  try {
    if (!req.user.permissions.includes('approve')) return res.status(403).json({ error: 'Access denied' });
    const applications = await Application.find({ status: { $in: ['Submitted', 'Under Review'] } }).sort({ createdAt: -1 });
    console.log('📋 Applications fetched by admin:', req.user.email, '| Count:', applications.length);
    res.json({ applications });
  } catch (error) {
    console.error('❌ Error fetching applications:', error);
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

// ================================
// APPROVE APPLICATION (ADMIN ONLY)
// ================================
router.post('/applications/:id/approve', auth, [
  body('password').isLength({ min: 6 })
], async (req, res) => {
  try {
    if (!req.user.permissions.includes('approve')) return res.status(403).json({ error: 'Access denied' });
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ error: 'Application not found' });
    const { password } = req.body;
    console.log('✅ Approving application:', application.applicantEmail, '| Role:', application.roleApplied);
    const userData = {
      email: application.applicantEmail,
      password,
      name: application.applicantName,
      role: application.roleApplied,
      organization: application.organization,
      location: application.location,
      phoneNumber: application.phoneNumber,
      accountStatus: 'Active',
      isEmailVerified: true,
      approvedBy: req.userId,
      approvedAt: new Date()
    };
    if (application.roleApplied === 'Verifier') {
      userData.verifierData = {
        licenseNumber: `NCCR-VER-${Date.now()}`,
        approvedBy: req.userId,
        approvedAt: new Date(),
        specializations: application.verifierApplication.expertise || [],
        qualifications: application.verifierApplication.qualifications,
        experience: application.verifierApplication.experience,
        certifications: application.verifierApplication.certifications
      };
    } else if (application.roleApplied === 'Buyer/Company') {
      userData.companyData = {
        verifiedCompany: true,
        kycStatus: 'Verified',
        companySize: application.companyApplication.companySize,
        industry: application.companyApplication.industry,
        annualEmissions: application.companyApplication.annualEmissions,
        registrationNumber: application.companyApplication.registrationNumber,
        sustainabilityGoals: application.companyApplication.sustainabilityGoals,
        website: application.companyApplication.website
      };
    }
    const user = new User(userData);
    await user.save();
    application.status = 'Approved';
    application.reviewedBy = req.userId;
    application.reviewedAt = new Date();
    await application.save();
    console.log('✅ User account created:', user.email, '| Role:', user.role);
    res.json({
      message: 'Application approved and user account created',
      userId: user._id,
      userRole: user.role,
      credentials: {
        email: user.email,
        password: password
      }
    });
  } catch (error) {
    console.error('❌ Application approval error:', error);
    res.status(500).json({ error: 'Failed to approve application' });
  }
});

// ================================
// TOKEN VERIFICATION
// ================================
router.get('/verify', auth, async (req, res) => {
  try {
    res.json({
      valid: true,
      user: {
        id: req.user._id,
        email: req.user.email,
        name: req.user.name,
        role: req.user.role,
        organization: req.user.organization,
        permissions: req.user.permissions
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Token verification failed' });
  }
});

// ================================
// DEBUG ROUTE (for development)
// ================================
router.get('/debug', async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    const appCount = await Application.countDocuments();
    const adminExists = await User.findOne({ email: 'admin@nccr.gov.in' });
    res.json({
      message: 'System status',
      users: userCount,
      applications: appCount,
      adminExists: !!adminExists,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: 'Debug failed' });
  }
});

module.exports = router;
