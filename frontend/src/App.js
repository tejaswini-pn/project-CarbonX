import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import AuthProvider from './components/auth/AuthProvider';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// Dashboard Layout
import DashboardLayout from './components/dashboard/DashboardLayout';

// Dashboard Pages
import HomePage from './pages/dashboard/HomePage';

// NGO/Community/Panchayat Pages
import CreateProjectPage from './pages/ngo/CreateProjectPage';
import FieldDataPage from './pages/ngo/FieldDataPage';
import MyProjectsPage from './pages/ngo/MyProjectsPage';
import CommunityHubPage from './pages/ngo/CommunityHubPage';

// Verifier Pages
import VerificationCenterPage from './pages/verifier/VerificationCenterPage';
import MRVCertificationPage from './pages/verifier/MRVCertificationPage';
import AssignedProjectsPage from './pages/verifier/AssignedProjectsPage';

// NCCR Admin Pages
import ProjectApprovalsPage from './pages/nccr/ProjectApprovalsPage';
import VerifierManagementPage from './pages/nccr/VerifierManagementPage';
import SystemGovernancePage from './pages/nccr/SystemGovernancePage';
import CreditRegistryPage from './pages/nccr/CreditRegistryPage';

// Buyer/Company Pages
import CreditMarketplacePage from './pages/buyer/CreditMarketplacePage';
import MyPortfolioPage from './pages/buyer/MyPortfolioPage';
import ESGReportsPage from './pages/buyer/ESGReportsPage';

// Public Pages
import PublicRegistryPage from './pages/public/PublicRegistryPage';
import ImpactTrackerPage from './pages/public/ImpactTrackerPage';
import TransparencyHubPage from './pages/public/TransparencyHubPage';
import InviteOfficerPage from './pages/nccr/InviteOfficerPage';
import GovernmentRegisterPage from './pages/auth/GovernmentRegisterPage';
// Import the new component
import ApplicationReviewPage from './pages/nccr/ApplicationReviewPage';



// then inside your Routes component:
// Add route in NCCR Admin section



// Add route (before the catch-all route)

// Styles
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <Router>
          <div className="App">
            <Routes>
              {/* Public Auth Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              
              {/* Dashboard Home - Protected */}
              <Route path="/" element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <HomePage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />
              <Route path="/register/government/:token" element={<GovernmentRegisterPage />} />
              
              


              {/* NGO/Community/Panchayat Routes */}
              <Route path="/create-project" element={
                <ProtectedRoute roles={['NGO/Community/Panchayat']}>
                  <DashboardLayout>
                    <CreateProjectPage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />
              
              <Route path="/field-data" element={
                <ProtectedRoute roles={['NGO/Community/Panchayat']}>
                  <DashboardLayout>
                    <FieldDataPage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />

              <Route path="/application-review" element={
                <ProtectedRoute roles={['NCCR Admin']}>
                  <DashboardLayout>
                    <ApplicationReviewPage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />


              <Route path="/my-projects" element={
                <ProtectedRoute roles={['NGO/Community/Panchayat']}>
                  <DashboardLayout>
                    <MyProjectsPage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />

              <Route path="/community-hub" element={
                <ProtectedRoute roles={['NGO/Community/Panchayat']}>
                  <DashboardLayout>
                    <CommunityHubPage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />

              {/* Verifier Routes */}
              <Route path="/verification-center" element={
                <ProtectedRoute roles={['Verifier']}>
                  <DashboardLayout>
                    <VerificationCenterPage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />

              <Route path="/mrv-certification" element={
                <ProtectedRoute roles={['Verifier']}>
                  <DashboardLayout>
                    <MRVCertificationPage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />

              <Route path="/assigned-projects" element={
                <ProtectedRoute roles={['Verifier']}>
                  <DashboardLayout>
                    <AssignedProjectsPage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />

              {/* NCCR Admin Routes */}
              <Route path="/project-approvals" element={
                <ProtectedRoute roles={['NCCR Admin']}>
                  <DashboardLayout>
                    <ProjectApprovalsPage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />
              
              <Route path="/verifier-management" element={
                <ProtectedRoute roles={['NCCR Admin']}>
                  <DashboardLayout>
                    <VerifierManagementPage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />

              <Route path="/system-governance" element={
                <ProtectedRoute roles={['NCCR Admin']}>
                  <DashboardLayout>
                    <SystemGovernancePage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />

              <Route path="/credit-registry" element={
                <ProtectedRoute roles={['NCCR Admin']}>
                  <DashboardLayout>
                    <CreditRegistryPage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />

              {/* Buyer/Company Routes */}
              <Route path="/credit-marketplace" element={
                <ProtectedRoute roles={['Buyer/Company']}>
                  <DashboardLayout>
                    <CreditMarketplacePage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />

              <Route path="/my-portfolio" element={
                <ProtectedRoute roles={['Buyer/Company']}>
                  <DashboardLayout>
                    <MyPortfolioPage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />

              <Route path="/esg-reports" element={
                <ProtectedRoute roles={['Buyer/Company']}>
                  <DashboardLayout>
                    <ESGReportsPage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />
                <Route path="/public-registry" element={<DashboardLayout>
                  <PublicRegistryPage />
                </DashboardLayout>} />


              <Route path="/impact-tracker" element={
                <DashboardLayout>
                  <ImpactTrackerPage />
                </DashboardLayout>
              } />

              <Route path="/transparency-hub" element={
                <DashboardLayout>
                  <TransparencyHubPage />
                </DashboardLayout>
              } />
            


  // Add route in NCCR Admin section
              <Route path="/invite-officer" element={
                <ProtectedRoute roles={['NCCR Admin']}>
                  <DashboardLayout>
                    <InviteOfficerPage />
                  </DashboardLayout>
                </ProtectedRoute>
              } />


              {/* Catch all route - redirect to home or login */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </Provider>
  );
}

export default App;
