import React from 'react';

export default function CTA({ onOpenProjectModal }) {
  return (
    <section className="py-24 md:py-36 bg-dark-bg text-dark-text border-b border-dark-border relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-4xl">
          
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2 h-2 rounded-full bg-signal-orange status-beacon inline-block" />
            <span className="font-mono text-xs uppercase tracking-widest text-dark-muted">
              Initiate Engagement
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.08] mb-8">
            Have something that needs building, fixing or scaling?
          </h2>

          <p className="text-lg md:text-xl text-dark-muted leading-relaxed max-w-2xl mb-12 font-normal">
            Whether you need a new digital system engineered from scratch, an urgent architectural rescue, 
            or long-term infrastructure maintenance, our engineers are ready.
          </p>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-5">
            <button
              onClick={() => onOpenProjectModal()}
              type="button"
              className="inline-flex items-center text-sm font-mono font-bold tracking-wide uppercase px-8 py-4 bg-white text-dark-bg hover:bg-signal-orange hover:text-white transition-colors duration-150 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-orange"
            >
              <span>Start a Project</span>
              <span className="ml-3 font-mono">→</span>
            </button>

            <a
              href="mailto:contact@drdebuggers.com"
              className="inline-flex items-center text-sm font-mono tracking-wide uppercase px-8 py-4 border border-dark-border text-dark-text hover:border-white transition-colors duration-150"
            >
              <span>contact@drdebuggers.com</span>
            </a>
          </div>

          {/* Response SLA Note */}
          <div className="mt-10 pt-6 border-t border-dark-border flex items-center gap-4 text-xs font-mono text-dark-muted">
            <span className="text-signal-green">✓</span>
            <span>Typical engineer response time: under 24 business hours. No spam, no sales calls.</span>
          </div>

        </div>

      </div>
    </section>
  );
}
