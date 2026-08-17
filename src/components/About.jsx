import React from 'react';

export default function About({ onOpenProjectModal }) {
  return (
    <section id="about" className="py-24 md:py-32 bg-bg-card border-b border-ink-border scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-10">
          <span className="font-mono text-xs font-bold text-signal-orange">07</span>
          <div className="h-[1px] w-12 bg-ink-border" />
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            The Company
          </span>
        </div>

        {/* Large Display Headline */}
        <div className="max-w-4xl mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.12]">
            Technical problems are our territory.
          </h2>
        </div>

        {/* Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Narrative & Commitments */}
          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-ink-muted leading-relaxed">
            <p>
              Dr. Debuggers was founded on a simple observation: modern businesses are overloaded with 
              fragile software, superficial fixes, and overcomplicated SaaS stacks that collapse when real pressure hits.
            </p>
            <p>
              We operate as a specialized technical partner. We don't just push code—we investigate the system topology, 
              harden databases, refactor bottlenecks, configure secure VPS infrastructure, and guarantee that your software 
              remains stable under real-world traffic.
            </p>
            <p>
              From ambitious startups building their v1 MVP to established companies needing legacy system rescue or 
              mission-critical maintenance, we bring clarity, precision, and engineering discipline to every project.
            </p>

            <div className="pt-6 border-t border-ink-border flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenProjectModal()}
                className="inline-flex items-center text-xs font-mono font-bold uppercase tracking-wider px-6 py-3.5 bg-ink text-white hover:bg-signal-orange transition-colors"
              >
                <span>Talk Directly to an Engineer</span>
                <span className="ml-2">→</span>
              </button>
            </div>
          </div>

          {/* Right Column: Operational Standard Specs */}
          <div className="lg:col-span-5 bg-bg border border-ink-border p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-ink-border">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                Our Operating Standard
              </span>
              <span className="font-mono text-[10px] text-signal-orange bg-bg-card border border-ink-border px-2 py-0.5">
                POLICY
              </span>
            </div>

            <ul className="space-y-4 text-xs sm:text-sm text-ink-muted font-sans">
              <li className="flex items-start gap-3">
                <span className="font-mono text-signal-orange font-bold text-sm">01</span>
                <div>
                  <strong className="text-ink block mb-0.5">Direct Developer Access</strong>
                  <span>No layers of account managers. You collaborate directly with the engineers writing the code.</span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="font-mono text-signal-orange font-bold text-sm">02</span>
                <div>
                  <strong className="text-ink block mb-0.5">Full IP & Source Ownership</strong>
                  <span>100% of the code, infrastructure configurations, and credentials belong to your company from day one.</span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="font-mono text-signal-orange font-bold text-sm">03</span>
                <div>
                  <strong className="text-ink block mb-0.5">Rigorous Code Verification</strong>
                  <span>Every pull request undergoes automated linting, security scans, and peer architectural review before release.</span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="font-mono text-signal-orange font-bold text-sm">04</span>
                <div>
                  <strong className="text-ink block mb-0.5">Continuous Documentation</strong>
                  <span>Every API endpoint, environment variable, and database schema is clearly documented for future developers.</span>
                </div>
              </li>
            </ul>

            <div className="pt-4 border-t border-ink-border text-[11px] font-mono text-ink-faint">
              LOCATION: Remote-First • Working with global teams across North America, Europe & APAC.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
