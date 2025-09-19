import { createSlice } from '@reduxjs/toolkit';

const blockchainSlice = createSlice({
  name: 'blockchain',
  initialState: {
    transactions: [
      {
        id: '0x1a2b3c4d5e6f7890',
        type: 'Credit Issuance',
        amount: 2450,
        from: 'System',
        to: 'Gujarat Conservation Trust',
        timestamp: '2024-09-10 14:30',
        status: 'Confirmed'
      }
    ],
    totalCreditsIssued: 12450,
    availableForTrade: 8340,
    retiredCredits: 4110,
    loading: false,
    error: null
  },
  reducers: {
    addTransaction: (state, action) => {
      state.transactions.unshift(action.payload);
    }
  }
});

export const { addTransaction } = blockchainSlice.actions;
export default blockchainSlice.reducer;
