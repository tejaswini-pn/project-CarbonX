const { Connection, Keypair, PublicKey, Transaction, SystemProgram } = require('@solana/web3.js');

class BlockchainService {
  constructor() {
    this.connection = new Connection(process.env.SOLANA_RPC_URL || 'https://api.devnet.solana.com', 'confirmed');
    this.initialized = false;
    this.wallet = null;
  }

  async initialize() {
    try {
      if (!process.env.SOLANA_PRIVATE_KEY) {
        console.log('⚠️  SOLANA_PRIVATE_KEY not found - blockchain features disabled');
        return false;
      }

      // Parse private key from environment
      const privateKeyArray = JSON.parse(process.env.SOLANA_PRIVATE_KEY);
      this.wallet = Keypair.fromSecretKey(new Uint8Array(privateKeyArray));
      
      console.log('🔗 Blockchain service initialized');
      console.log('📍 Wallet Address:', this.wallet.publicKey.toString());
      
      // Check balance
      const balance = await this.connection.getBalance(this.wallet.publicKey);
      console.log('💰 Wallet Balance:', balance / 1000000000, 'SOL');
      
      this.initialized = true;
      return true;
    } catch (error) {
      console.error('❌ Blockchain initialization failed:', error.message);
      console.log('📝 Continuing without blockchain features...');
      return false;
    }
  }

  async getBalance() {
    if (!this.initialized) {
      return 0;
    }
    
    try {
      const balance = await this.connection.getBalance(this.wallet.publicKey);
      return balance / 1000000000; // Convert lamports to SOL
    } catch (error) {
      console.error('Error getting balance:', error.message);
      return 0;
    }
  }

  async createProjectRecord(projectData) {
    if (!this.initialized) {
      return {
        success: false,
        error: 'Blockchain not initialized'
      };
    }

    try {
      // Create a simple transaction to record project creation
      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: this.wallet.publicKey,
          toPubkey: this.wallet.publicKey, // Self-transfer for demo
          lamports: 1000, // 0.000001 SOL
        })
      );

      const signature = await this.connection.sendTransaction(transaction, [this.wallet]);
      await this.connection.confirmTransaction(signature);

      console.log('🆔 Project recorded on blockchain:', signature);
      
      return {
        success: true,
        transactionId: signature,
        blockchainAddress: this.wallet.publicKey.toString(),
        projectId: projectData.projectId,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('❌ Blockchain project creation failed:', error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }

  async issueCarbonCredits(projectId, creditsAmount) {
    if (!this.initialized) {
      return {
        success: false,
        error: 'Blockchain not initialized'
      };
    }

    try {
      // Create a transaction representing carbon credit issuance
      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: this.wallet.publicKey,
          toPubkey: this.wallet.publicKey,
          lamports: creditsAmount * 1000, // Represent credits as lamports
        })
      );

      const signature = await this.connection.sendTransaction(transaction, [this.wallet]);
      await this.connection.confirmTransaction(signature);

      console.log('🌱 Carbon credits issued on blockchain:', signature);
      
      return {
        success: true,
        transactionId: signature,
        projectId: projectId,
        creditsIssued: creditsAmount,
        timestamp: new Date().toISOString(),
        blockchainNetwork: 'solana-devnet'
      };
    } catch (error) {
      console.error('❌ Carbon credit issuance failed:', error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }

  async getTransactionHistory() {
    if (!this.initialized) {
      return [];
    }

    try {
      const signatures = await this.connection.getSignaturesForAddress(
        this.wallet.publicKey,
        { limit: 10 }
      );

      const transactions = [];
      for (const sig of signatures) {
        transactions.push({
          signature: sig.signature,
          blockTime: sig.blockTime,
          slot: sig.slot,
          status: sig.err ? 'Failed' : 'Confirmed',
          timestamp: new Date((sig.blockTime || Date.now() / 1000) * 1000).toISOString()
        });
      }

      return transactions;
    } catch (error) {
      console.error('❌ Transaction history fetch failed:', error.message);
      return [];
    }
  }
}

module.exports = new BlockchainService();
