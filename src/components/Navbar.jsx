import React, { useState, useEffect } from 'react';
import { navigateToSection } from '../utils/navigation';

export default function Navbar({ currentPath, onNavigate, onOpenProjectModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Services', type: 'route', href: '/services' },
    { name: 'About', type: 'section', sectionId: 'about' },
    { name: 'Process', type: 'section', sectionId: 'process' },
    { name: 'FAQ', type: 'section', sectionId: 'faq' },
    { name: 'Contact', type: 'route', href: '/contact' },
  ];

  const handleRouteClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(href);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionClick = (sectionId) => {
    setMobileMenuOpen(false);
    navigateToSection(sectionId, currentPath, onNavigate);
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-bg/95 backdrop-blur-sm border-b border-ink-border py-3 shadow-[0_2px_12px_rgba(0,0,0,0.04)]'
          : 'bg-transparent py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Brand Mark */}
          <a
            href="/"
            onClick={handleLogoClick}
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-orange"
            aria-label="Dr. Debuggers Home"
          >
            <span className="font-mono font-bold text-sm bg-ink text-white px-2 py-1 tracking-tighter group-hover:bg-signal-orange transition-colors">
              D/
            </span>
            <span className="font-sans font-bold text-lg tracking-tight text-ink">
              Dr. Debuggers
            </span>
          </a>

          {/* Operational Beacon - Desktop */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 border border-ink-border bg-bg-card/80 text-[11px] font-mono text-ink-muted">
            <span className="w-2 h-2 rounded-full bg-signal-green status-beacon inline-block" />
            <span className="tracking-wider uppercase">Systems Active & Taking Projects</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6" aria-label="Main Navigation">
            {navItems.map((item) => {
              if (item.type === 'route') {
                const isActive = currentPath === item.href;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleRouteClick(e, item.href)}
                    className={`text-xs uppercase tracking-widest font-mono transition-colors relative py-1 ${
                      isActive
                        ? 'text-signal-orange font-bold border-b-2 border-signal-orange'
                        : 'text-ink-muted hover:text-ink hover:border-b-2 hover:border-signal-orange'
                    }`}
                  >
                    {item.name}
                  </a>
                );
              }

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => handleSectionClick(item.sectionId)}
                  className="text-xs uppercase tracking-widest font-mono transition-colors relative py-1 text-ink-muted hover:text-ink hover:border-b-2 hover:border-signal-orange focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-orange"
                >
                  {item.name}
                </button>
              );
            })}
          </nav>

          {/* Action CTA */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              onClick={() => onOpenProjectModal()}
              type="button"
              className="inline-flex items-center justify-center text-xs font-mono font-medium tracking-wide uppercase px-4 py-2.5 bg-ink text-white hover:bg-signal-orange transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-orange"
            >
              <span>Start a Project</span>
              <span className="ml-2 font-mono">→</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border border-ink-border text-ink hover:bg-ink hover:text-white transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle mobile menu"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {mobileMenuOpen ? (
                  <path strokeLinecap="square" strokeLinejoin="miter" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="square" strokeLinejoin="miter" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-4 pb-6 border-t border-ink-border bg-bg-card px-4 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 pb-3 border-b border-ink-border text-[11px] font-mono text-ink-muted">
              <span className="w-2 h-2 rounded-full bg-signal-green status-beacon inline-block" />
              <span>SYSTEMS ONLINE / ACCEPTING CLIENTS</span>
            </div>
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => {
                if (item.type === 'route') {
                  const isActive = currentPath === item.href;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleRouteClick(e, item.href)}
                      className={`text-sm font-mono uppercase tracking-wider py-1 flex justify-between items-center ${
                        isActive ? 'text-signal-orange font-bold' : 'text-ink hover:text-signal-orange'
                      }`}
                    >
                      <span>{item.name}</span>
                      <span className="text-ink-faint text-xs">→</span>
                    </a>
                  );
                }

                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => handleSectionClick(item.sectionId)}
                    className="text-left text-sm font-mono uppercase tracking-wider text-ink hover:text-signal-orange py-1 flex justify-between items-center"
                  >
                    <span>{item.name}</span>
                    <span className="text-ink-faint text-xs">↓</span>
                  </button>
                );
              })}
            </div>
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenProjectModal();
                }}
                type="button"
                className="w-full text-center text-xs font-mono font-medium tracking-wide uppercase px-4 py-3 bg-ink text-white hover:bg-signal-orange transition-colors"
              >
                Start a Project →
              </button>
            </div>
          </div>
        )}

      </div>
    </header>
  );
}
