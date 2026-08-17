import React from 'react';
import { principles } from '../data/principles';

export default function Principles() {
  return (
    <section id="principles" className="py-24 md:py-32 bg-dark-bg text-dark-text border-b border-dark-border scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-dark-border">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="font-mono text-xs font-bold text-signal-orange">04</span>
              <div className="h-[1px] w-12 bg-dark-border" />
              <span className="font-mono text-xs uppercase tracking-widest text-dark-muted">
                Engineering Discipline
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Why Dr. Debuggers
            </h2>
          </div>

          <div className="mt-4 md:mt-0 font-mono text-xs text-dark-muted max-w-sm">
            Core principles guiding every line of code, database query, and infrastructure deployment.
          </div>
        </div>

        {/* 2x2 Clean Editorial Grid with Hairline Dividers */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-dark-border border border-dark-border">
          
          {/* Top Row / Column 1 */}
          <div className="p-8 sm:p-12 space-y-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xl font-bold text-signal-orange">
                  {principles[0].num}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-dark-muted">
                  DISCIPLINE_01
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                {principles[0].title}
              </h3>
              <div className="font-mono text-xs uppercase text-signal-orange mb-4">
                {principles[0].subtitle}
              </div>
              <p className="text-dark-muted leading-relaxed font-sans text-base">
                {principles[0].description}
              </p>
            </div>
            <div className="pt-6 border-t border-dark-border/60 font-mono text-xs text-dark-muted">
              Anti-Pattern Avoided: Trend chasing & bloated dependencies.
            </div>
          </div>

          {/* Top Row / Column 2 */}
          <div className="p-8 sm:p-12 space-y-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xl font-bold text-signal-orange">
                  {principles[1].num}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-dark-muted">
                  DISCIPLINE_02
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                {principles[1].title}
              </h3>
              <div className="font-mono text-xs uppercase text-signal-orange mb-4">
                {principles[1].subtitle}
              </div>
              <p className="text-dark-muted leading-relaxed font-sans text-base">
                {principles[1].description}
              </p>
            </div>
            <div className="pt-6 border-t border-dark-border/60 font-mono text-xs text-dark-muted">
              Anti-Pattern Avoided: Superficial patches & recurring regressions.
            </div>
          </div>

        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-dark-border border-b border-l border-r border-dark-border">
          
          {/* Bottom Row / Column 1 */}
          <div className="p-8 sm:p-12 space-y-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xl font-bold text-signal-orange">
                  {principles[2].num}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-dark-muted">
                  DISCIPLINE_03
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                {principles[2].title}
              </h3>
              <div className="font-mono text-xs uppercase text-signal-orange mb-4">
                {principles[2].subtitle}
              </div>
              <p className="text-dark-muted leading-relaxed font-sans text-base">
                {principles[2].description}
              </p>
            </div>
            <div className="pt-6 border-t border-dark-border/60 font-mono text-xs text-dark-muted">
              Anti-Pattern Avoided: "Works on my machine" deployment failures.
            </div>
          </div>

          {/* Bottom Row / Column 2 */}
          <div className="p-8 sm:p-12 space-y-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xl font-bold text-signal-orange">
                  {principles[3].num}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-dark-muted">
                  DISCIPLINE_04
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                {principles[3].title}
              </h3>
              <div className="font-mono text-xs uppercase text-signal-orange mb-4">
                {principles[3].subtitle}
              </div>
              <p className="text-dark-muted leading-relaxed font-sans text-base">
                {principles[3].description}
              </p>
            </div>
            <div className="pt-6 border-t border-dark-border/60 font-mono text-xs text-dark-muted">
              Anti-Pattern Avoided: Spaghetti code & proprietary lock-in.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
