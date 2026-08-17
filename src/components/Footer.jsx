import React, { useState, useEffect } from 'react';
import { navigateToSection } from '../utils/navigation';

export default function Footer({ onNavigate, onOpenProjectModal }) {
  const [utcTime, setUtcTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toUTCString().slice(17, 25) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleRoute = (e, path) => {
    e.preventDefault();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSection = (sectionId) => {
    navigateToSection(sectionId, window.location.pathname, onNavigate);
  };

  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'contact@drdebuggers.com';

  return (
    <footer className="bg-dark-bg text-dark-text border-t border-dark-border pt-16 pb-12 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-dark-border">
          
          {/* Col 1: Brand & Positioning */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono font-bold text-sm bg-signal-orange text-white px-2 py-1 tracking-tighter">
                D/
              </span>
              <span className="font-sans font-bold text-xl tracking-tight text-white">
                Dr. Debuggers
              </span>
            </div>
            <p className="text-dark-muted font-sans text-sm leading-relaxed max-w-sm">
              IT Solutions, Software Development & Digital Infrastructure. Building dependable digital systems for modern businesses.
            </p>
            <div className="pt-2 flex items-center gap-2 text-dark-muted">
              <span className="w-2 h-2 rounded-full bg-signal-green status-beacon" />
              <span className="text-[11px]">SYS_STATUS: ALL NODES NOMINAL</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-white font-bold uppercase tracking-widest text-[11px] block mb-2">
              Navigation
            </span>
            <ul className="space-y-2 text-dark-muted">
              <li>
                <a
                  href="/services"
                  onClick={(e) => handleRoute(e, '/services')}
                  className="hover:text-signal-orange transition-colors"
                >
                  01 // Services Catalog
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSection('work')}
                  className="hover:text-signal-orange transition-colors text-left"
                >
                  02 // Selected Work
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSection('principles')}
                  className="hover:text-signal-orange transition-colors text-left"
                >
                  03 // Engineering Principles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSection('process')}
                  className="hover:text-signal-orange transition-colors text-left"
                >
                  04 // Delivery Process
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSection('capabilities')}
                  className="hover:text-signal-orange transition-colors text-left"
                >
                  05 // Capabilities Matrix
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSection('about')}
                  className="hover:text-signal-orange transition-colors text-left"
                >
                  06 // The Company
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSection('faq')}
                  className="hover:text-signal-orange transition-colors text-left"
                >
                  07 // Frequently Answered (FAQ)
                </button>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleRoute(e, '/contact')}
                  className="hover:text-signal-orange transition-colors"
                >
                  08 // Contact Desk
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Inquiry & Spec */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-white font-bold uppercase tracking-widest text-[11px] block mb-2">
              Direct Engineering Dispatch
            </span>
            <div className="p-4 bg-dark-surface border border-dark-border space-y-2">
              <div className="text-dark-muted text-[11px]">Primary Email:</div>
              <a
                href={`mailto:${contactEmail}`}
                className="text-white font-bold hover:text-signal-orange transition-colors block"
              >
                {contactEmail}
              </a>
              <div className="pt-2 border-t border-dark-border text-[11px] text-dark-muted">
                System Ops Desk: Available 24/7 for Retainer Clients
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenProjectModal()}
              className="w-full py-2.5 px-4 bg-white text-dark-bg hover:bg-signal-orange hover:text-white font-bold uppercase tracking-wider transition-colors text-center"
            >
              Start a Project →
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-dark-muted">
          <div>
            © {new Date().getFullYear()} Dr. Debuggers Inc. All rights reserved. Zero vendor lock-in.
          </div>
          
          <div className="flex items-center gap-6">
            <span>TIME: <strong className="text-white font-normal">{utcTime || '00:00:00 UTC'}</strong></span>
            <span>ENV: <strong className="text-signal-green font-normal">PRODUCTION</strong></span>
          </div>
        </div>

      </div>
    </footer>
  );
}
