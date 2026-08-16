import React from 'react';

export default function Intro() {
  return (
    <section className="py-24 md:py-32 bg-bg border-b border-ink-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Number / Label */}
        <div className="flex items-center gap-4 mb-10">
          <span className="font-mono text-xs font-bold text-signal-orange">01</span>
          <div className="h-[1px] w-12 bg-ink-border" />
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            Positioning & Ethos
          </span>
        </div>

        {/* Large Typography Statement */}
        <div className="max-w-5xl mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.12]">
            Technology should remove complexity, not create more of it.
          </h2>
        </div>

        {/* Asymmetric 2-Column Editorial Description */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 pt-10 border-t border-ink-border">
          
          <div className="md:col-span-5">
            <h3 className="font-mono text-sm uppercase tracking-widest text-ink font-semibold mb-4">
              Direct Engineering Engagement
            </h3>
            <p className="text-base text-ink-muted leading-relaxed">
              Most software projects fail not from lack of ambition, but from undisciplined architecture, 
              excessive third-party layers, and fragile shortcuts. We eliminate technical debt at the foundation.
            </p>
          </div>

          <div className="md:col-span-7 space-y-6">
            <p className="text-lg md:text-xl text-ink leading-relaxed font-normal">
              Whether you are architecting a new product from the ground up, recovering an unstable system, 
              or scaling infrastructure under heavy concurrency, <strong className="font-semibold text-ink">Dr. Debuggers</strong> provides 
              senior engineering capability without agency bloat.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-ink-border-light font-mono text-xs text-ink-muted">
              <div className="flex items-start gap-3">
                <span className="text-signal-orange font-bold font-mono">01/</span>
                <div>
                  <strong className="text-ink block mb-1">Architecture First</strong>
                  <span>We build scalable databases and lean APIs that don't crumble under traffic.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-signal-orange font-bold font-mono">02/</span>
                <div>
                  <strong className="text-ink block mb-1">Total Transparency</strong>
                  <span>Direct communication with the engineers writing and deploying your code.</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
