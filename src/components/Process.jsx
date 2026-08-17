import React from 'react';
import { processSteps } from '../data/principles';

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-32 bg-bg-card border-b border-ink-border scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-ink-border">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="font-mono text-xs font-bold text-signal-orange">05</span>
              <div className="h-[1px] w-12 bg-ink-border" />
              <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Systematic Delivery
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink">
              The Engineering Process
            </h2>
          </div>

          <div className="mt-4 md:mt-0 font-mono text-xs text-ink-muted">
            Predictable, transparent delivery lifecycle with documented verification at every milestone.
          </div>
        </div>

        {/* Process Steps List with Visual Connecting Rail */}
        <div className="space-y-0 divide-y divide-ink-border border-t border-b border-ink-border">
          {processSteps.map((step) => (
            <div
              key={step.step}
              className="py-10 px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start hover:bg-bg/50 transition-colors group"
            >
              {/* Step Index & Phase */}
              <div className="lg:col-span-3 flex items-start gap-4">
                <span className="font-mono text-2xl font-bold text-ink-faint group-hover:text-signal-orange transition-colors">
                  {step.step}
                </span>
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-ink-faint block">
                    PHASE
                  </span>
                  <h3 className="text-2xl font-bold text-ink group-hover:text-signal-orange transition-colors">
                    {step.phase}
                  </h3>
                </div>
              </div>

              {/* Summary & Detailed Breakdown */}
              <div className="lg:col-span-5 space-y-2">
                <h4 className="text-base sm:text-lg font-bold text-ink">
                  {step.summary}
                </h4>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed font-normal">
                  {step.details}
                </p>
              </div>

              {/* Output Deliverable */}
              <div className="lg:col-span-4 bg-bg border border-ink-border p-4">
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink-faint block mb-1">
                  Key Output & Verification
                </span>
                <span className="font-mono text-xs text-ink font-medium flex items-center gap-2">
                  <span className="text-signal-orange">⚡</span>
                  <span>{step.output}</span>
                </span>
              </div>

            </div>
          ))}
        </div>

        {/* Process Footnote */}
        <div className="mt-12 p-6 bg-bg border border-ink-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-ink-muted">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-signal-green" />
            <span>Weekly asynchronous video updates, private GitHub repositories, and dedicated Slack/Teams communication channel.</span>
          </div>
          <span className="text-ink font-bold whitespace-nowrap">0 Missed Milestones</span>
        </div>

      </div>
    </section>
  );
}
