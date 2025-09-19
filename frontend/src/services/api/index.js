const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const api = {
  // Auth endpoints
  login: (credentials) => 
    fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    }),
  
  register: (userData) =>
    fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    }),

  // Projects endpoints
  getPublicProjects: () =>
    fetch(`${API_BASE_URL}/projects/public`),
  
  getProjects: (token) =>
    fetch(`${API_BASE_URL}/projects`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }),

  createProject: (projectData, token) =>
    fetch(`${API_BASE_URL}/projects`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
      },
      body: JSON.stringify(projectData)
    }),

  // Blockchain endpoints
  getBlockchainStatus: (token) =>
    fetch(`${API_BASE_URL}/blockchain/status`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }),

  getTransactions: (token) =>
    fetch(`${API_BASE_URL}/blockchain/transactions`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }),

  issueCredits: (projectId, creditsAmount, token) =>
    fetch(`${API_BASE_URL}/projects/${projectId}/credits/issue`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
      },
      body: JSON.stringify({ creditsAmount })
    })
};
