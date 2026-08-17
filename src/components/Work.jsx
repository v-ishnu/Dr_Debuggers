import React, { useState } from 'react';
import { projects } from '../data/projects';

export default function Work({ onOpenProjectModal }) {
  const [activeProject, setActiveProject] = useState(projects[0]);

  return (
    <section id="work" className="py-24 md:py-32 bg-bg border-b border-ink-border scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-ink-border">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="font-mono text-xs font-bold text-signal-orange">03</span>
              <div className="h-[1px] w-12 bg-ink-border" />
              <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Proven Engineering
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink">
              Selected Work
            </h2>
          </div>

          <div className="mt-4 md:mt-0 font-mono text-xs text-ink-muted">
            Representative case studies across web systems, distributed APIs, and cloud operations.
          </div>
        </div>

        {/* Project Selector Rail */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-10">
          {projects.map((proj) => {
            const isSelected = activeProject.id === proj.id;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => setActiveProject(proj)}
                className={`p-4 text-left border transition-all ${
                  isSelected
                    ? 'bg-ink text-white border-ink shadow-md'
                    : 'bg-bg-card text-ink border-ink-border hover:border-ink'
                }`}
              >
                <span className="block font-mono text-xs mb-1 opacity-70">
                  PROJECT {proj.index}
                </span>
                <span className="block font-sans font-bold text-sm sm:text-base leading-tight truncate">
                  {proj.title}
                </span>
                <span className={`block font-mono text-[11px] mt-2 ${isSelected ? 'text-signal-orange' : 'text-ink-muted'}`}>
                  {proj.category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Project Deep Showcase Display */}
        <div className="border border-ink-border bg-bg-card p-6 sm:p-10 lg:p-12 shadow-sm">
          
          {/* Metadata Banner */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-ink-border">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs uppercase px-2.5 py-1 bg-ink text-white">
                CASE {activeProject.index}
              </span>
              <span className="font-mono text-xs text-ink-muted">
                Client: <strong className="text-ink">{activeProject.client}</strong>
              </span>
              <span className="font-mono text-xs text-ink-muted hidden sm:inline">
                Year: {activeProject.year}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {activeProject.scope.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] bg-bg border border-ink-border px-2 py-0.5 text-ink-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Core Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 items-start">
            
            {/* Left: Summary & Architecture Blueprint */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-ink mb-4">
                  {activeProject.title}
                </h3>
                <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                  {activeProject.summary}
                </p>
              </div>

              <div className="p-5 bg-bg border border-ink-border space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink font-bold">
                  <span className="w-2 h-2 bg-signal-orange" />
                  <span>Engineered Architecture</span>
                </div>
                <p className="font-mono text-xs sm:text-sm text-ink leading-relaxed">
                  {activeProject.architecture}
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenProjectModal(`Inquiry based on Case Study: ${activeProject.title}`)}
                  className="inline-flex items-center text-xs font-mono font-bold uppercase tracking-wider px-4 py-2.5 bg-ink text-white hover:bg-signal-orange transition-colors"
                >
                  <span>Request Similar Architecture Review</span>
                  <span className="ml-2">→</span>
                </button>
              </div>
            </div>

            {/* Right: Technical Metric Cards */}
            <div className="lg:col-span-5 space-y-4">
              <h4 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                System Benchmarks & Outcomes
              </h4>

              <div className="space-y-3">
                {activeProject.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-bg border border-ink-border flex items-center justify-between"
                  >
                    <div>
                      <span className="font-mono text-xs uppercase text-ink-faint block">
                        {m.label}
                      </span>
                      <span className="font-mono text-2xl font-bold text-ink tracking-tight block">
                        {m.value}
                      </span>
                    </div>
                    <span className="font-mono text-xs bg-bg-card border border-ink-border text-signal-orange font-semibold px-2.5 py-1">
                      {m.change}
                    </span>
                  </div>
                ))}
              </div>

              {/* Technical Footnote */}
              <div className="p-3 border border-dashed border-ink-border text-[11px] font-mono text-ink-faint">
                ⚡ Audited & validated with continuous automated integration testing and production telemetry.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
