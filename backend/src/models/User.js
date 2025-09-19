const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long']
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  role: {
    type: String,
    enum: {
      values: ['NGO/Community/Panchayat', 'Verifier', 'NCCR Admin', 'Buyer/Company', 'General Public'],
      message: '{VALUE} is not a valid role'
    },
    required: [true, 'Role is required']
  },
  
  // Account Status and Verification
  accountStatus: {
    type: String,
    enum: ['Pending', 'Active', 'Suspended', 'Rejected', 'Under Review'],
    default: function() {
      // Auto-approve for public roles, require approval for others
      if (['NGO/Community/Panchayat', 'General Public'].includes(this.role)) {
        return 'Active';
      }
      return 'Pending';
    }
  },
  
  registrationType: {
    type: String,
    enum: ['Public', 'Application', 'Government'],
    default: function() {
      switch(this.role) {
        case 'NGO/Community/Panchayat':
        case 'General Public':
          return 'Public';
        case 'Verifier':
        case 'Buyer/Company':
          return 'Application';
        case 'NCCR Admin':
          return 'Government';
        default:
          return 'Public';
      }
    }
  },
  
  // Basic Info
  organization: {
    type: String,
    required: [true, 'Organization is required'],
    trim: true
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  phoneNumber: String,
  specialization: [String],
  
  // Role-specific permissions
  permissions: [{
    type: String,
    enum: ['read', 'write', 'delete', 'admin', 'approve', 'verify', 'invite', 'system']
  }],
  
  // Verifier-specific fields
  verifierData: {
    licenseNumber: String,
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    approvedAt: Date,
    specializations: [String],
    rating: { type: Number, default: 5, min: 0, max: 5 },
    verificationCount: { type: Number, default: 0 },
    maxConcurrentProjects: { type: Number, default: 5 },
    qualifications: String,
    experience: String,
    certifications: String,
    expertise: [String]
  },
  
  // Company-specific fields  
  companyData: {
    verifiedCompany: { type: Boolean, default: false },
    creditPurchaseLimit: { type: Number, default: 1000 },
    kycStatus: { type: String, enum: ['Pending', 'Verified', 'Rejected'], default: 'Pending' },
    taxId: String,
    businessLicense: String,
    companySize: String,
    industry: String,
    annualEmissions: Number,
    registrationNumber: String,
    sustainabilityGoals: String,
    website: String
  },
  
  // Government Admin fields
  governmentData: {
    department: String,
    designation: String,
    clearanceLevel: { type: String, enum: ['L1', 'L2', 'L3'], default: 'L1' },
    employeeId: String
  },
  
  // Standard fields
  isActive: { type: Boolean, default: true },
  isEmailVerified: { type: Boolean, default: true },
  lastLogin: Date,
  loginCount: { type: Number, default: 0 },
  
  // System tracking
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  approvedAt: Date
  
}, {
  timestamps: true,
  toJSON: { 
    transform: function(doc, ret) {
      delete ret.password;
      return ret;
    }
  }
});

// Password hashing
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Set permissions based on role and status
userSchema.pre('save', function(next) {
  if (!this.isModified('role') && !this.isModified('accountStatus')) return next();
  
  if (this.accountStatus !== 'Active') {
    this.permissions = ['read']; // Limited access for non-active accounts
    return next();
  }
  
  switch (this.role) {
    case 'NGO/Community/Panchayat':
      this.permissions = ['read', 'write'];
      break;
    case 'Verifier':
      this.permissions = ['read', 'write', 'verify'];
      break;
    case 'NCCR Admin':
      this.permissions = ['read', 'write', 'delete', 'admin', 'approve', 'verify', 'invite', 'system'];
      break;
    case 'Buyer/Company':
      this.permissions = ['read'];
      break;
    case 'General Public':
      this.permissions = ['read'];
      break;
    default:
      this.permissions = ['read'];
  }
  next();
});

// Password comparison
userSchema.methods.comparePassword = async function(candidatePassword) {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    throw new Error('Password comparison failed');
  }
};

// Check if user can login
userSchema.methods.canLogin = function() {
  return this.isActive && this.accountStatus === 'Active' && this.isEmailVerified;
};

module.exports = mongoose.model('User', userSchema);
