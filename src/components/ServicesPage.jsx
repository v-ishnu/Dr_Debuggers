import React from 'react';
import Services from './Services';
import TechCapabilities from './TechCapabilities';
import Process from './Process';
import FAQ from './FAQ';
import CTA from './CTA';

export default function ServicesPage({ onOpenProjectModal }) {
  return (
    <div className="pt-24 md:pt-32">
      {/* Services Header */}
      <section className="py-12 md:py-20 bg-bg border-b border-ink-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs font-bold text-signal-orange">SERVICES</span>
            <div className="h-[1px] w-12 bg-ink-border" />
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Engineering Catalog
            </span>
          </div>

          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ink leading-[1.08] mb-6">
              IT Solutions & Software Development Services
            </h1>
            <p className="text-lg sm:text-xl text-ink-muted leading-relaxed font-normal">
              We engineer dependable digital systems across web development, cross-platform mobile apps, 
              scalable APIs, cloud infrastructure, and mission-critical system maintenance.
            </p>
          </div>
        </div>
      </section>

      {/* Services Catalog */}
      <Services onOpenProjectModal={onOpenProjectModal} />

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
