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
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import ContactPage from './components/ContactPage';
import ServicesPage from './components/ServicesPage';
import BulkMailingPage from './components/BulkMailingPage';
import NotFoundPage from './components/NotFoundPage';
import { updateSEO } from './lib/seo';

export default function App() {
  const [currentPath, setCurrentPath] = useState(
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [initialService, setInitialService] = useState('');

  // Synchronize SEO & AEO metadata and structured data
  useEffect(() => {
    updateSEO(currentPath);
  }, [currentPath]);

  // Handle browser back/forward buttons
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
      window.scrollTo({ top: 0, behavior: 'smooth' });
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

  // Render appropriate view based on route
  const renderContent = () => {
    switch (currentPath) {
      case '/':
      case '':
        return (
          <>
            <Hero onOpenProjectModal={handleOpenModal} />
            <Intro />
            <Services onOpenProjectModal={handleOpenModal} />
            <Work onOpenProjectModal={handleOpenModal} />
            <Principles />
            <Process />
            <TechCapabilities />
            <About onOpenProjectModal={handleOpenModal} />
            <FAQ onOpenProjectModal={handleOpenModal} />
            <CTA onOpenProjectModal={handleOpenModal} />
          </>
        );
      case '/services':
        return <ServicesPage onOpenProjectModal={handleOpenModal} onNavigate={handleNavigate} />;
      case '/services/bulk-mailing':
        return <BulkMailingPage onOpenProjectModal={handleOpenModal} onNavigate={handleNavigate} />;
      case '/contact':
        return <ContactPage onOpenProjectModal={handleOpenModal} />;
      default:
        return <NotFoundPage onNavigate={handleNavigate} />;
    }
  };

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
        {renderContent()}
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
