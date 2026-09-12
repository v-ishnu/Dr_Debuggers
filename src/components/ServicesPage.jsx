import React from 'react';
import Services from './Services';
import HostingServices from './HostingServices';
import TechCapabilities from './TechCapabilities';
import Process from './Process';
import FAQ from './FAQ';
import CTA from './CTA';

export default function ServicesPage({ onOpenProjectModal, onNavigate }) {
  return (
    <div className="pt-24 md:pt-32">
      {/* Services Header */}
      <section className="py-12 md:py-20 bg-bg border-b border-ink-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs font-bold text-signal-orange">SERVICES</span>
            <div className="h-[1px] w-12 bg-ink-border" />
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Engineering & Infrastructure Directory
            </span>
          </div>

          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ink leading-[1.08] mb-6">
              IT Solutions, Software & Hosting Infrastructure
            </h1>
            <p className="text-lg sm:text-xl text-ink-muted leading-relaxed font-normal">
              We engineer dependable digital systems: custom web and mobile software, scalable APIs, 
              NVMe web hosting, Linux & Windows VPS, dedicated bare-metal servers, and production maintenance.
            </p>
          </div>
        </div>
      </section>

      {/* Services Catalog */}
      <Services onOpenProjectModal={onOpenProjectModal} />

      {/* Hosting & Production Infrastructure Catalog */}
      <HostingServices />

      {/* Upcoming Platform Highlight */}
      <section className="py-16 md:py-20 bg-bg-card border-b border-ink-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 border border-ink-border bg-bg flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-signal-orange">UPCOMING INFRASTRUCTURE</span>
                <span className="font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 border border-signal-orange/40 text-signal-orange bg-signal-orange/5">
                  Coming Soon
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-ink">
                Bulk Mailing & Dedicated Email Delivery Platform
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed font-normal">
                Dr. Debuggers is engineering a developer-first bulk mailing platform featuring dedicated IP pools,
                automated warm-up schedules, real-time bounce telemetry, and strict SPF/DKIM/DMARC compliance.
              </p>
            </div>
            <div className="flex-shrink-0">
              <a
                href="/services/bulk-mailing"
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigate) onNavigate('/services/bulk-mailing');
                }}
                className="inline-flex items-center text-xs font-mono font-bold uppercase tracking-wider px-5 py-3 bg-ink text-white hover:bg-signal-orange transition-colors"
              >
                <span>Explore Upcoming Platform</span>
                <span className="ml-2 font-mono">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Matrix */}
      <TechCapabilities />

      {/* Delivery Process */}
      <Process />

      {/* Frequently Answered Questions */}
      <FAQ onOpenProjectModal={onOpenProjectModal} />

      {/* Action Banner */}
      <CTA onOpenProjectModal={onOpenProjectModal} />
    </div>
  );
}
