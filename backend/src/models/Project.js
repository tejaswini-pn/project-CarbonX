const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  projectId: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  name: {
    type: String,
    required: [true, 'Project name is required'],
    trim: true,
    maxlength: [200, 'Project name cannot exceed 200 characters']
  },
  description: {
    type: String,
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  coordinates: {
    lat: {
      type: Number,
      required: [true, 'Latitude is required'],
      min: [-90, 'Latitude must be between -90 and 90'],
      max: [90, 'Latitude must be between -90 and 90']
    },
    lng: {
      type: Number,
      required: [true, 'Longitude is required'],
      min: [-180, 'Longitude must be between -180 and 180'],
      max: [180, 'Longitude must be between -180 and 180']
    }
  },
  area: {
    type: Number,
    required: [true, 'Project area is required'],
    min: [0, 'Area cannot be negative']
  },
  status: {
    type: String,
    enum: ['Planning', 'Pending Approval', 'Approved', 'Implementation', 'Monitoring', 'Credit Issuance', 'Completed'],
    default: 'Planning'
  },
  approvalStatus: {
    type: String,
    enum: ['Pending', 'Under Review', 'Approved', 'Rejected', 'More Info Needed'],
    default: 'Pending'
  },
  progress: {
    type: Number,
    min: [0, 'Progress cannot be negative'],
    max: [100, 'Progress cannot exceed 100%'],
    default: 0
  },
  species: [{
    type: String,
    enum: ['Rhizophora', 'Avicennia', 'Bruguiera', 'Ceriops', 'Other']
  }],
  plantingDate: Date,
  expectedCompletionDate: Date,
  actualCompletionDate: Date,
  verificationStage: {
    type: String,
    enum: ['Planning', 'Site Preparation', 'Document Review', 'Field Verification', 'Satellite Verification', 'Credits Issued'],
    default: 'Planning'
  },
  creditsProjected: {
    type: Number,
    min: [0, 'Projected credits cannot be negative'],
    default: 0
  },
  creditsIssued: {
    type: Number,
    min: [0, 'Issued credits cannot be negative'],
    default: 0
  },
  creditPrice: {
    type: Number,
    min: [0, 'Credit price cannot be negative'],
    default: 25
  },
  // Community information
  community: {
    name: {
      type: String,
      required: [true, 'Community name is required']
    },
    contactPerson: String,
    email: String,
    phoneNumber: String
  },
  communityMembers: {
    type: Number,
    min: [0, 'Community members count cannot be negative'],
    default: 0
  },
  // Project team
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  fieldCoordinator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  verifier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  // Visibility and access
  publicVisible: {
    type: Boolean,
    default: true
  },
  // Documents and media
  documents: [{
    filename: String,
    originalName: String,
    path: String,
    mimetype: String,
    size: Number,
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  photos: [{
    filename: String,
    originalName: String,
    path: String,
    caption: String,
    coordinates: {
      lat: Number,
      lng: Number
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  // Blockchain integration
  blockchainData: {
    contractAddress: String,
    transactionHash: String,
    blockNumber: Number,
    confirmed: {
      type: Boolean,
      default: false
    },
    networkId: String
  },
  // MRV data
  mrvData: {
    lastSatelliteImagery: Date,
    vegetationIndex: Number,
    carbonEstimate: Number,
    anomaliesDetected: Boolean,
    lastMRVUpdate: Date,
    verificationReports: [{
      reportId: String,
      verifiedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      verificationDate: Date,
      findings: String,
      approved: Boolean
    }]
  },
  // Financial tracking
  funding: {
    totalRequired: Number,
    totalRaised: Number,
    sources: [{
      source: String,
      amount: Number,
      date: Date
    }]
  },
  revenueSharing: {
    communityShare: {
      type: Number,
      default: 60 // 60% to community
    },
    operationalShare: {
      type: Number,
      default: 30 // 30% for operations
    },
    platformShare: {
      type: Number,
      default: 10 // 10% platform fee
    }
  }
}, {
  timestamps: true
});

// Indexes for better performance
projectSchema.index({ location: 'text', name: 'text' });
projectSchema.index({ status: 1 });
projectSchema.index({ approvalStatus: 1 });
projectSchema.index({ 'coordinates.lat': 1, 'coordinates.lng': 1 });
projectSchema.index({ createdBy: 1 });
projectSchema.index({ fieldCoordinator: 1 });
projectSchema.index({ verifier: 1 });

// Virtual for credits remaining
projectSchema.virtual('creditsRemaining').get(function() {
  return this.creditsProjected - this.creditsIssued;
});

// Generate unique project ID
projectSchema.pre('save', async function(next) {
  if (!this.projectId) {
    const count = await mongoose.model('Project').countDocuments();
    this.projectId = `CBN-${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

// Calculate projected credits based on area and species
projectSchema.methods.calculateProjectedCredits = function() {
  const carbonRates = {
    'Rhizophora': 4.2,
    'Avicennia': 3.8,
    'Bruguiera': 3.5,
    'Ceriops': 3.1,
    'Other': 3.0
  };

  if (this.species && this.species.length > 0) {
    let totalRate = 0;
    this.species.forEach(species => {
      totalRate += carbonRates[species] || 3.0;
    });
    const avgRate = totalRate / this.species.length;
    this.creditsProjected = Math.round(this.area * avgRate);
  }
  return this.creditsProjected;
};

// Static method to get projects by role
projectSchema.statics.getProjectsByRole = function(userId, userRole) {
  let query = {};
  
  switch (userRole) {
    case 'NGO/Community/Panchayat':
      query.createdBy = userId;
      break;
    case 'Verifier':
      query.verifier = userId;
      break;
    case 'NCCR Admin':
      // Can see all projects
      break;
    case 'Buyer/Company':
      query.status = { $in: ['Credit Issuance', 'Completed'] };
      query.publicVisible = true;
      break;
    case 'General Public':
      query.publicVisible = true;
      break;
    default:
      query.publicVisible = true;
  }
  
  return this.find(query)
    .populate('createdBy fieldCoordinator verifier approvedBy', 'name email organization')
    .sort({ createdAt: -1 });
};

module.exports = mongoose.model('Project', projectSchema);
