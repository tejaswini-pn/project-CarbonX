const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  applicantEmail: {
    type: String,
    required: true,
    lowercase: true
  },
  applicantName: {
    type: String,
    required: true
  },
  roleApplied: {
    type: String,
    enum: ['Verifier', 'Buyer/Company'],
    required: true
  },
  
  // Verifier Application Data
  verifierApplication: {
    qualifications: String,
    certifications: String,
    experience: String,
    expertise: [String],
    previousWork: String,
    references: [{
      name: String,
      organization: String,
      contact: String
    }]
  },
  
  // Company Application Data
  companyApplication: {
    companyName: String,
    companySize: String,
    industry: String,
    annualRevenue: String,
    annualEmissions: Number,
    sustainabilityGoals: String,
    registrationNumber: String,
    taxId: String,
    website: String,
    sustainabilityReports: [String]
  },
  
  // Common fields
  organization: String,
  location: String,
  phoneNumber: String,
  
  // Application status
  status: {
    type: String,
    enum: ['Submitted', 'Under Review', 'Approved', 'Rejected', 'More Info Needed'],
    default: 'Submitted'
  },
  
  // Review process
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  reviewedAt: Date,
  reviewComments: String,
  
  // Documents (for future implementation)
  documents: [{
    originalName: String,
    filename: String,
    path: String,
    mimetype: String,
    size: Number,
    uploadedAt: { type: Date, default: Date.now }
  }],
  
}, {
  timestamps: true
});

module.exports = mongoose.model('Application', applicationSchema);
