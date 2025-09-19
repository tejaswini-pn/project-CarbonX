import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { logout } from '../../store/slices/authSlice';
import './DashboardLayout.css';

const DashboardLayout = ({ children }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

const navItems = [
  { path: '/', label: 'Dashboard', icon: '🏠' },
  
  // NGO/Community/Panchayat Routes
  { path: '/create-project', label: 'Create Project', icon: '🌱', roles: ['NGO/Community/Panchayat'] },
  { path: '/field-data', label: 'Field Data Entry', icon: '📊', roles: ['NGO/Community/Panchayat'] },
  { path: '/my-projects', label: 'My Projects', icon: '📁', roles: ['NGO/Community/Panchayat'] },
  { path: '/community-hub', label: 'Community Hub', icon: '👥', roles: ['NGO/Community/Panchayat'] },
  
  // Verifier Routes  
  { path: '/verification-center', label: 'Verification Center', icon: '✅', roles: ['Verifier'] },
  { path: '/mrv-certification', label: 'MRV Certification', icon: '📋', roles: ['Verifier'] },
  { path: '/assigned-projects', label: 'Assigned Projects', icon: '🎯', roles: ['Verifier'] },
  
  // NCCR Admin Routes
  { path: '/project-approvals', label: 'Project Approvals', icon: '🏛️', roles: ['NCCR Admin'] },
  { path: '/verifier-management', label: 'Verifier Management', icon: '⚙️', roles: ['NCCR Admin'] },
  { path: '/system-governance', label: 'System Governance', icon: '📈', roles: ['NCCR Admin'] },
  { path: '/credit-registry', label: 'Credit Registry', icon: '🏆', roles: ['NCCR Admin'] },
{ path: '/application-review', label: 'Review Applications', icon: '📋', roles: ['NCCR Admin'] },

  
  // Buyer/Company Routes
  { path: '/credit-marketplace', label: 'Credit Marketplace', icon: '🛒', roles: ['Buyer/Company'] },
  { path: '/my-portfolio', label: 'My Portfolio', icon: '💼', roles: ['Buyer/Company'] },
  { path: '/esg-reports', label: 'ESG Reports', icon: '📄', roles: ['Buyer/Company'] },
  
  // General Public Routes
  { path: '/public-registry', label: 'Public Registry', icon: '🌍' },
  
 
  { path: '/invite-officer', label: 'Invite Officer', icon: '👨‍💼', roles: ['NCCR Admin'] },
];


  const visibleNavItems = navItems.filter(item => 
    !item.roles || item.roles.includes(user?.role)
  );

  return (
    <div className="dashboard-layout">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <h2>CarbonX</h2>
          </div>
          
          <div className="nav-menu">
            {visibleNavItems.map((item) => (
              <button
                key={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                onClick={() => navigate(item.path)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>

          <div className="nav-user">
            <div className="user-info">
              <span className="user-name">{user?.name}</span>
              <span className="user-role">{user?.role}</span>
            </div>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="main-content">
        <div className="container">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
