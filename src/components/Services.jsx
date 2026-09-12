import React, { useState } from 'react';
import { services } from '../data/services';

export default function Services({ onOpenProjectModal }) {
  const [expandedId, setExpandedId] = useState('01');

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-bg-card border-b border-ink-border scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-ink-border">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="font-mono text-xs font-bold text-signal-orange">02</span>
              <div className="h-[1px] w-12 bg-ink-border" />
              <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Core Capabilities
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink">
              Engineering Services
            </h2>
          </div>

          <div className="mt-4 md:mt-0 font-mono text-xs text-ink-muted max-w-xs">
            Disciplined software development, infrastructure hardening, and lifecycle maintenance.
          </div>
        </div>

        {/* Structured Editorial List (Not SaaS Card Grid) */}
        <div className="divide-y divide-ink-border border-t border-b border-ink-border">
          {services.map((service) => {
            const isExpanded = expandedId === service.id;
            return (
              <div
                key={service.id}
                className={`transition-colors duration-200 ${
                  isExpanded ? 'bg-bg/60' : 'hover:bg-bg/40'
                }`}
              >
                {/* Clickable Header Row */}
                <button
                  type="button"
                  onClick={() => toggleExpand(service.id)}
                  aria-expanded={isExpanded}
                  className="w-full text-left py-8 px-2 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6 group focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-orange"
                >
                  {/* Left: Index + Code + Title */}
                  <div className="flex items-start md:items-center gap-6 md:gap-10">
                    <span className="font-mono text-lg sm:text-xl font-bold text-ink-faint group-hover:text-signal-orange transition-colors">
                      {service.id}
                    </span>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-faint bg-ink-border/50 px-1.5 py-0.5">
                          {service.code}
                        </span>
                        <span className="font-mono text-xs text-ink-muted">
                          Lead: {service.leadTime}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-ink group-hover:text-signal-orange transition-colors">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  {/* Right: Subtitle snippet + indicator */}
                  <div className="flex items-center justify-between md:justify-end gap-6 md:w-5/12 pl-12 md:pl-0">
                    <p className="text-sm text-ink-muted font-normal line-clamp-1 hidden sm:block">
                      {service.subtitle}
                    </p>
                    <span className={`font-mono text-sm px-3 py-1 border transition-all ${
                      isExpanded
                        ? 'bg-ink text-white border-ink'
                        : 'border-ink-border text-ink group-hover:border-ink'
                    }`}>
                      {isExpanded ? 'CLOSE −' : 'DETAILS +'}
                    </span>
                  </div>
                </button>

                {/* Expanded Deep-Dive Details */}
                {isExpanded && (
                  <div className="px-4 sm:px-12 pb-10 pt-2 border-t border-ink-border/50 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Architectural Overview */}
                    <div className="lg:col-span-6 space-y-4">
                      <h4 className="font-mono text-xs uppercase tracking-widest text-ink font-semibold">
                        Technical Scope & Approach
                      </h4>
                      <p className="text-base text-ink leading-relaxed">
                        {service.description}
                      </p>
                      
                      <div className="pt-4">
                        <h5 className="font-mono text-xs uppercase tracking-widest text-ink-muted mb-2">
                          Standard Stack
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {service.tech.map((t) => (
                            <span
                              key={t}
                              className="font-mono text-xs bg-bg-card border border-ink-border px-2.5 py-1 text-ink"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Specific Deliverables List */}
                    <div className="lg:col-span-6 bg-bg-card border border-ink-border p-6 flex flex-col justify-between">
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-widest text-ink font-semibold mb-4">
                          Core Deliverables
                        </h4>
                        <ul className="space-y-2.5 text-sm text-ink-muted">
                          {service.deliverables.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="text-signal-orange font-mono font-bold mt-0.5">✓</span>
                              <span className="text-ink font-medium">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-6 mt-6 border-t border-ink-border flex flex-wrap items-center justify-between gap-4">
                        <span className="font-mono text-xs text-ink-muted">
                          Typical timeline: <strong className="text-ink">{service.leadTime}</strong>
                        </span>
                        {service.externalUrl ? (
                          <div className="flex items-center gap-4">
                            <a
                              href={service.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono text-xs font-bold uppercase tracking-wider text-signal-orange hover:text-signal-orange-dark inline-flex items-center gap-1.5 focus:outline-none"
                            >
                              <span>View Hosting Platform</span>
                              <span>↗</span>
                            </a>
                            <span className="text-ink-border">/</span>
                            <button
                              type="button"
                              onClick={() => onOpenProjectModal(service.title)}
                              className="font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-ink inline-flex items-center gap-1.5 focus:outline-none"
                            >
                              <span>Inquire</span>
                              <span>→</span>
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onOpenProjectModal(service.title)}
                            className="font-mono text-xs font-bold uppercase tracking-wider text-signal-orange hover:text-signal-orange-dark inline-flex items-center gap-1.5 focus:outline-none"
                          >
                            <span>Inquire On This Service</span>
                            <span>→</span>
                          </button>
                        )}
                      </div>
                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
