import React from 'react';
import { techCapabilities } from '../data/techStack';

export default function TechCapabilities() {
  return (
    <section id="capabilities" className="py-24 md:py-32 bg-bg border-b border-ink-border scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-ink-border">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="font-mono text-xs font-bold text-signal-orange">06</span>
              <div className="h-[1px] w-12 bg-ink-border" />
              <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Stack & Tools
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink">
              Technical Capabilities
            </h2>
          </div>

          <div className="mt-4 md:mt-0 font-mono text-xs text-ink-muted max-w-sm">
            Battle-tested technologies selected for performance, maintainability, and enterprise reliability.
          </div>
        </div>

        {/* 4-Column Technical Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techCapabilities.map((cat) => (
            <div
              key={cat.code}
              className="bg-bg-card border border-ink-border p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-ink-border">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-signal-orange font-bold">
                    {cat.code}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-ink-faint" />
                </div>

                <h3 className="text-lg font-bold text-ink mb-2">
                  {cat.category}
                </h3>
                <p className="text-xs text-ink-muted mb-6 leading-relaxed">
                  {cat.description}
                </p>

                <div className="space-y-2.5">
                  {cat.items.map((item) => (
                    <div
                      key={item.name}
                      className="p-2.5 bg-bg border border-ink-border/70 flex flex-col justify-between text-xs"
                    >
                      <span className="font-mono font-bold text-ink">
                        {item.name}
                      </span>
                      <span className="text-[11px] text-ink-muted font-normal mt-0.5">
                        {item.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-6 border-t border-ink-border text-[10px] font-mono text-ink-faint uppercase tracking-wider">
                Production Verified
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
