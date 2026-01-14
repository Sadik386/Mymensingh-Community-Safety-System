import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ReportForm from './pages/ReportForm';
import Login from './pages/Login';
import ModerationDashboard from './pages/ModerationDashboard';
import UserDashboard from './pages/UserDashboard';
import LandingPage from './pages/LandingPage';

const AppContent = () => {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="min-h-screen">
      {!isLanding && <Navbar />}
      <main className={!isLanding ? "container mx-auto" : ""}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/feed" element={<Home />} />
          <Route path="/report" element={<ReportForm />} />
          <Route path="/login" element={<Login />} />
          <Route path="/moderation" element={<ModerationDashboard />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          {/* Catch-all route to feed instead of home/landing */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {!isLanding && (
        <footer className="mt-20 pb-10 text-center text-slate-600 text-[10px] uppercase font-black tracking-[0.2em]">
          &copy; 2026 Mymensingh Community Safety &copy; All Rights Reserved
        </footer>
      )}
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
