
import React, { useState } from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import Features from './components/Features.tsx';
import HowItWorks from './components/HowItWorks.tsx';
import DualSection from './components/DualSection.tsx';
import Stats from './components/Stats.tsx';
import SuccessStories from './components/SuccessStories.tsx';
import IndustryCategories from './components/IndustryCategories.tsx';
import CTA from './components/CTA.tsx';
import Footer from './components/Footer.tsx';
import AiAssistant from './components/AiAssistant.tsx';
import AuthModal from './components/AuthModal.tsx';
import ProfileModal from './components/ProfileModal.tsx';
import { AuthProvider, UserRole } from './contexts/AuthContext.tsx';

const AppContent: React.FC = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [initialRole, setInitialRole] = useState<UserRole>('student');

  const openAuth = (mode: 'login' | 'signup', role: UserRole) => {
    setAuthMode(mode);
    setInitialRole(role);
    setIsAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden selection:bg-indigo-100 selection:text-indigo-700 bg-white">
      <Navbar onOpenAuth={openAuth} onOpenProfile={() => setIsProfileModalOpen(true)} />
      <main className="flex-grow">
        <Hero onOpenAuth={openAuth} />
        <Stats />
        <Features />
        <IndustryCategories />
        <HowItWorks />
        <DualSection onOpenAuth={openAuth} />
        <SuccessStories />
        <AiAssistant />
        <CTA onOpenAuth={openAuth} />
      </main>
      <Footer />

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        initialMode={authMode}
        initialRole={initialRole}
      />
      <ProfileModal 
        isOpen={isProfileModalOpen} 
        onClose={() => setIsProfileModalOpen(false)} 
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
