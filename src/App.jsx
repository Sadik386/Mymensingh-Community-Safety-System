import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import ReportForm from './pages/ReportForm';
import Login from './pages/Login';
import ModerationDashboard from './pages/ModerationDashboard';
import UserDashboard from './pages/UserDashboard';
import LandingPage from './pages/LandingPage';
import LocationPage from './pages/LocationPage';

const AppContent = () => {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="min-h-screen">
      {!isLanding && <Navbar />}
      <main className={!isLanding ? "container mx-auto" : ""}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><LandingPage /></PageTransition>} />
            <Route path="/feed" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/report" element={<PageTransition><ReportForm /></PageTransition>} />
            <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
            <Route path="/moderation" element={<PageTransition><ModerationDashboard /></PageTransition>} />
            <Route path="/dashboard" element={<PageTransition><UserDashboard /></PageTransition>} />
            <Route path="/locations/:id" element={<PageTransition><LocationPage /></PageTransition>} />
            {/* Catch-all route to feed instead of home/landing */}
            <Route path="*" element={<PageTransition><Home /></PageTransition>} />
          </Routes>
        </AnimatePresence>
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
