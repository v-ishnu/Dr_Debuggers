import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Services from './components/Services';
import Work from './components/Work';
import Principles from './components/Principles';
import Process from './components/Process';
import TechCapabilities from './components/TechCapabilities';
import About from './components/About';
import CTA from './components/CTA';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import ContactPage from './components/ContactPage';

export default function App() {
  const [currentPath, setCurrentPath] = useState(
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [initialService, setInitialService] = useState('');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (path) => {
    if (path !== currentPath) {
      window.history.pushState(null, '', path);
      setCurrentPath(path);
    }
  };

  const handleOpenModal = (serviceName = '') => {
    setInitialService(serviceName);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setInitialService('');
  };

  const isContactPage = currentPath === '/contact';

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col selection:bg-ink selection:text-white">
      {/* Sticky Minimal Navbar */}
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onOpenProjectModal={handleOpenModal}
      />

      {/* Main Routed Content */}
      <main id="main-content" className="flex-grow">
        {isContactPage ? (
          <ContactPage onOpenProjectModal={handleOpenModal} />
        ) : (
          <>
            <Hero onOpenProjectModal={handleOpenModal} />
            <Intro />
            <Services onOpenProjectModal={handleOpenModal} />
            <Work onOpenProjectModal={handleOpenModal} />
            <Principles />
            <Process />
            <TechCapabilities />
            <About onOpenProjectModal={handleOpenModal} />
            <CTA onOpenProjectModal={handleOpenModal} />
          </>
        )}
      </main>

      {/* Technical Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenProjectModal={handleOpenModal}
      />

      {/* Interactive Project Inquiry & Direct Chat Modal */}
      <ContactModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        initialService={initialService}
      />
    </div>
  );
}
