import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { usePortfolio } from './context/PortfolioContext.jsx';
import { PhysicsProvider } from './context/PhysicsContext.jsx';

// Public Portfolio Components
import { Navbar } from './components/Navbar.jsx';
import { HeroSection } from './components/HeroSection.jsx';
import { AboutSection } from './components/AboutSection.jsx';
import { SkillsSection } from './components/SkillsSection.jsx';
import { EducationSection } from './components/EducationSection.jsx';
import { ProjectsSection } from './components/ProjectsSection.jsx';
import { ExperienceSection } from './components/ExperienceSection.jsx';
import { CertificationsSection } from './components/CertificationsSection.jsx';
import { ContactSection } from './components/ContactSection.jsx';
import { Footer } from './components/Footer.jsx';

// Admin Components
import { AdminLogin } from './admin/AdminLogin.jsx';
import { AdminLayout } from './admin/AdminLayout.jsx';

// Public Portfolio Full Page Container
const PublicPortfolio = () => {
  const { loading } = usePortfolio();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#09090B] text-[#F4F4F5]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-3 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin shadow-lg shadow-emerald-500/20" />
          <p className="text-xs font-mono text-zinc-400 tracking-wider">INITIALIZING SIGNAL EMERALD DARK...</p>
        </div>
      </div>
    );
  }

  return (
    <PhysicsProvider>
      <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] relative selection:bg-emerald-500/20 selection:text-emerald-300 overflow-x-hidden font-sans">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <EducationSection />
          <ProjectsSection />
          <ExperienceSection />
          <CertificationsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </PhysicsProvider>
  );
};

export const App = () => {
  return (
    <Routes>
      {/* Public Portfolio Route */}
      <Route path="/" element={<PublicPortfolio />} />

      {/* Admin Authentication Route */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Admin Dashboard Route */}
      <Route path="/admin" element={<AdminLayout />} />

      {/* Catch-all redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
