import React, { useState, useEffect, useRef } from 'react';
import { navigateToSection } from '../utils/navigation';
import { serviceSubmenuItems } from '../data/servicesNav.js';

export default function Navbar({ currentPath, onNavigate, onOpenProjectModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const dropdownRef = useRef(null);
  const closeTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close desktop dropdown on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        if (closeTimeoutRef.current) {
          clearTimeout(closeTimeoutRef.current);
          closeTimeoutRef.current = null;
        }
        setServicesDropdownOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (closeTimeoutRef.current) {
          clearTimeout(closeTimeoutRef.current);
          closeTimeoutRef.current = null;
        }
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setServicesDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
      closeTimeoutRef.current = null;
    }, 150);
  };

  const navItems = [
    { name: 'About', type: 'section', sectionId: 'about' },
    { name: 'Process', type: 'section', sectionId: 'process' },
    { name: 'FAQ', type: 'section', sectionId: 'faq' },
    { name: 'Contact', type: 'route', href: '/contact' },
  ];

  const handleRouteClick = (e, href) => {
    e.preventDefault();
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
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
            {/* Services Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => {
                  if (closeTimeoutRef.current) {
                    clearTimeout(closeTimeoutRef.current);
                    closeTimeoutRef.current = null;
                  }
                  setServicesDropdownOpen(!servicesDropdownOpen);
                }}
                onFocus={handleMouseEnter}
                aria-expanded={servicesDropdownOpen}
                aria-haspopup="true"
                className={`text-xs uppercase tracking-widest font-mono transition-colors relative py-1 inline-flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-orange ${
                  currentPath.startsWith('/services')
                    ? 'text-signal-orange font-bold border-b-2 border-signal-orange'
                    : 'text-ink-muted hover:text-ink hover:border-b-2 hover:border-signal-orange'
                }`}
              >
                <span>Services</span>
                <span className={`text-[9px] transition-transform duration-150 ${servicesDropdownOpen ? 'rotate-180 text-signal-orange' : 'text-ink-faint'}`}>
                  ▾
                </span>
              </button>

              {/* Minimalist Services Submenu Panel with Seamless Hover Bridge */}
              {servicesDropdownOpen && (
                <div
                  className="absolute top-full left-0 pt-2 w-72 z-50"
                  role="menu"
                  aria-orientation="vertical"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {/* Invisible Hover Bridge connecting trigger to submenu */}
                  <div className="absolute top-0 left-0 right-0 h-2" aria-hidden="true" />

                  <div className="bg-bg-card border border-ink-border p-2 shadow-lg space-y-1">
                    {serviceSubmenuItems.map((sub) => {
                      const isSubActive = currentPath === sub.href;
                      return (
                        <a
                          key={sub.id}
                          href={sub.href}
                          role="menuitem"
                          onClick={(e) => handleRouteClick(e, sub.href)}
                          className={`block p-2.5 transition-colors border ${
                            isSubActive
                              ? 'bg-bg border-ink-border text-signal-orange font-bold'
                              : 'border-transparent hover:bg-bg hover:border-ink-border text-ink'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-mono text-xs font-semibold tracking-wide">
                              {sub.name}
                            </span>
                            {sub.status === 'coming-soon' ? (
                              <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 border border-signal-orange/40 text-signal-orange bg-signal-orange/5 font-bold tracking-wider">
                                {sub.statusLabel || 'Coming Soon'}
                              </span>
                            ) : (
                              <span className="font-mono text-[10px] text-ink-faint">
                                {sub.code}
                              </span>
                            )}
                          </div>
                          <p className="font-sans text-[11px] text-ink-muted leading-snug font-normal line-clamp-1">
                            {sub.description}
                          </p>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* General Nav Items */}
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
              
              {/* Mobile Services Expandable Submenu */}
              <div className="border-b border-ink-border/60 pb-3">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  aria-expanded={mobileServicesOpen}
                  className={`w-full text-left text-sm font-mono uppercase tracking-wider py-1 flex justify-between items-center ${
                    currentPath.startsWith('/services') ? 'text-signal-orange font-bold' : 'text-ink hover:text-signal-orange'
                  }`}
                >
                  <span>Services</span>
                  <span className="text-ink-faint text-xs font-mono">{mobileServicesOpen ? '−' : '+'}</span>
                </button>

                {mobileServicesOpen && (
                  <div className="pl-3 pt-2 space-y-2 border-l-2 border-ink-border ml-1 mt-1">
                    {serviceSubmenuItems.map((sub) => {
                      const isSubActive = currentPath === sub.href;
                      return (
                        <a
                          key={sub.id}
                          href={sub.href}
                          onClick={(e) => handleRouteClick(e, sub.href)}
                          className={`text-xs font-mono py-1.5 flex items-center justify-between transition-colors ${
                            isSubActive ? 'text-signal-orange font-bold' : 'text-ink-muted hover:text-ink'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span>{sub.name}</span>
                            {sub.status === 'coming-soon' && (
                              <span className="font-mono text-[9px] uppercase px-1.5 py-0.2 border border-signal-orange/40 text-signal-orange">
                                Soon
                              </span>
                            )}
                          </div>
                          <span className="text-ink-faint text-xs">→</span>
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Remaining Mobile Nav Items */}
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
