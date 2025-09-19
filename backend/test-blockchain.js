require('dotenv').config();
const blockchainService = require('./src/services/blockchainService');

async function testBlockchain() {
  console.log('🧪 Testing blockchain integration...\n');

  // Initialize blockchain service
  const initialized = await blockchainService.initialize();
  if (!initialized) {
    console.error('❌ Blockchain initialization failed');
    return;
  }

  // Test balance check
  try {
    const balance = await blockchainService.getBalance();
    console.log('💰 Wallet balance:', balance, 'SOL');
  } catch (error) {
    console.error('❌ Balance check failed:', error.message);
  }

  // Test project creation
  try {
    console.log('\n📝 Testing project creation on blockchain...');
    const projectResult = await blockchainService.createProjectRecord({
      projectId: 'TEST-001',
      name: 'Test Mangrove Project',
      area: 100,
      creditsProjected: 500
    });
    
    if (projectResult.success) {
      console.log('✅ Project created on blockchain');
      console.log('🆔 Transaction ID:', projectResult.transactionId);
    }
  } catch (error) {
    console.error('❌ Project creation test failed:', error.message);
  }

  // Test transaction history
  try {
    console.log('\n📜 Testing transaction history...');
    const history = await blockchainService.getTransactionHistory();
    console.log('✅ Transaction history retrieved');
    console.log('📊 Recent transactions:', history.length);
  } catch (error) {
    console.error('❌ Transaction history test failed:', error.message);
  }

  console.log('\n🎉 Blockchain tests completed!');
}

testBlockchain();
