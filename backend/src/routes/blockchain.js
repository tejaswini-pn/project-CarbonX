const express = require('express');
const blockchainService = require('../services/blockchainService');
const { auth } = require('../middleware/auth');
const router = express.Router();

// Get blockchain status
router.get('/status', auth, async (req, res) => {
  try {
    const balance = await blockchainService.getBalance();
    const initialized = blockchainService.initialized;

    res.json({
      status: initialized ? 'Connected' : 'Disconnected',
      network: 'Solana Devnet',
      balance: balance,
      walletAddress: process.env.SOLANA_WALLET_ADDRESS,
      rpcUrl: process.env.SOLANA_RPC_URL
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to get blockchain status',
      details: error.message 
    });
  }
});

// Record project on blockchain
router.post('/projects', auth, async (req, res) => {
  try {
    const { projectId, name, area, creditsProjected } = req.body;

    if (!projectId || !name) {
      return res.status(400).json({ error: 'Project ID and name are required' });
    }

    const result = await blockchainService.createProjectRecord({
      projectId,
      name,
      area,
      creditsProjected,
      createdBy: req.userId
    });

    if (result.success) {
      res.json({
        message: 'Project recorded on blockchain successfully',
        transactionId: result.transactionId,
        blockchainAddress: result.blockchainAddress,
        timestamp: result.timestamp
      });
    } else {
      res.status(500).json({ 
        error: 'Failed to record project on blockchain',
        details: result.error 
      });
    }
  } catch (error) {
    res.status(500).json({ 
      error: 'Blockchain project creation failed',
      details: error.message 
    });
  }
});

// Issue carbon credits
router.post('/credits/issue', auth, async (req, res) => {
  try {
    const { projectId, creditsAmount } = req.body;

    if (!projectId || !creditsAmount || creditsAmount <= 0) {
      return res.status(400).json({ error: 'Valid project ID and credits amount required' });
    }

    const result = await blockchainService.issueCarbonCredits(projectId, creditsAmount);

    if (result.success) {
      res.json({
        message: 'Carbon credits issued successfully',
        transactionId: result.transactionId,
        creditsIssued: result.creditsIssued,
        projectId: result.projectId,
        timestamp: result.timestamp
      });
    } else {
      res.status(500).json({ 
        error: 'Failed to issue carbon credits',
        details: result.error 
      });
    }
  } catch (error) {
    res.status(500).json({ 
      error: 'Carbon credit issuance failed',
      details: error.message 
    });
  }
});

// Get transaction history
router.get('/transactions', auth, async (req, res) => {
  try {
    const transactions = await blockchainService.getTransactionHistory();
    
    res.json({
      transactions: transactions,
      count: transactions.length,
      network: 'Solana Devnet'
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to fetch transaction history',
      details: error.message 
    });
  }
});

module.exports = router;
