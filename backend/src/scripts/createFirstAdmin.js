const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

async function createFirstAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/carbonx', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('🔄 Connected to MongoDB');

    // Check if any NCCR admin already exists
    const existingAdmin = await User.findOne({ role: 'NCCR Admin' });
    if (existingAdmin) {
      console.log('❌ NCCR Admin already exists:', existingAdmin.email);
      console.log('📧 Use existing admin credentials to login');
      await mongoose.connection.close();
      process.exit(0);
    }

    // Create the first NCCR admin
    const firstAdmin = new User({
      email: 'admin@nccr.gov.in',
      password: 'NCCRAdmin@123',
      name: 'NCCR System Administrator',
      role: 'NCCR Admin',
      organization: 'National Carbon Credit Registry',
      location: 'New Delhi, India',
      accountStatus: 'Active',
      isEmailVerified: true,
      governmentData: {
        department: 'Ministry of Environment, Forest and Climate Change',
        designation: 'Joint Secretary',
        clearanceLevel: 'L3',
        employeeId: 'NCCR001'
      }
    });

    await firstAdmin.save();

    console.log('✅ First NCCR Admin created successfully!');
    console.log('📧 Email: admin@nccr.gov.in');
    console.log('🔑 Password: NCCRAdmin@123');
    console.log('⚠️  Please change password after first login!');
    console.log('🎯 Role: NCCR Admin');
    console.log('🏛️ Organization: National Carbon Credit Registry');
    
  } catch (error) {
    console.error('❌ Error creating first admin:', error);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

createFirstAdmin();
