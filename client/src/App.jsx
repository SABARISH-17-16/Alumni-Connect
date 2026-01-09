import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// ✅ FIXED IMPORT PATH (Changed '../..' to '.')
import { AuthProvider, useAuth } from './context/AuthContext'; 

import Register from './components/auth/Register';
import Login from './components/auth/Login';
import UserProfile from './components/profile/UserProfile'; 
import LandingPage from './components/Home/LandingPage'; 

// Import Dashboards
import StudentDashboard from './components/dashboard/StudentDashboard';
import AlumniDashboard from './components/dashboard/AlumniDashboard';
import StaffDashboard from './components/dashboard/StaffDashboard';

// --- THE TRAFFIC CONTROLLER ---
const DashboardController = () => {
  const { currentUser, userRole, logout } = useAuth();

  // 1. If NOT logged in, show Landing Page
  if (!currentUser) return <LandingPage />;

  // 2. Loading State
  if (!userRole) {
    return (
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px', background: '#f3f4f6' }}>
        <p style={{ fontSize: '1.2rem', color: '#6b7280' }}>Loading Profile...</p>
        <button onClick={() => logout()} style={{ padding: '10px 20px', background: '#dc2626', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Reset</button>
      </div>
    );
  }

  // 3. ROUTING LOGIC
  if (userRole === 'alumni') return <AlumniDashboard />;
  if (userRole === 'staff') return <StaffDashboard />;
  
  return <StudentDashboard />;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
          <Routes>
            <Route path="/" element={<DashboardController />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<UserProfile />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;