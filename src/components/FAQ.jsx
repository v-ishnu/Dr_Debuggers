import React, { useState } from 'react';
import { faqs } from '../data/faq';

export default function FAQ({ onOpenProjectModal }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 md:py-32 bg-bg border-b border-ink-border scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-ink-border">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="font-mono text-xs font-bold text-signal-orange">09</span>
              <div className="h-[1px] w-12 bg-ink-border" />
              <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Frequently Answered
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink">
              Common Questions
            </h2>
          </div>

          <div className="mt-4 md:mt-0 font-mono text-xs text-ink-muted max-w-sm">
            Direct, factual answers about our engineering scope, engagement models, and technical standards.
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="divide-y divide-ink-border border-t border-b border-ink-border bg-bg-card shadow-sm">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={faq.id || idx} className="transition-colors">
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left py-6 px-4 sm:px-8 flex items-start justify-between gap-6 group focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-orange"
                >
                  <div className="flex items-start gap-4 sm:gap-6">
                    <span className="font-mono text-sm font-bold text-signal-orange mt-0.5">
                      {faq.id || (idx + 1).toString().padStart(2, '0')}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-ink group-hover:text-signal-orange transition-colors">
                      {faq.question}
                    </h3>
                  </div>

                  <span className={`font-mono text-xs px-2.5 py-1 border transition-all mt-0.5 shrink-0 ${
                    isOpen
                      ? 'bg-ink text-white border-ink'
                      : 'border-ink-border text-ink group-hover:border-ink'
                  }`}>
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-8 pb-8 pt-1 text-base text-ink-muted leading-relaxed font-sans pl-12 sm:pl-16 border-t border-ink-border/40">
                    <p className="max-w-4xl">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footnote */}
        <div className="mt-8 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-ink-muted">
          <span>Have a specific architectural requirement or question not listed here?</span>
          <button
            type="button"
            onClick={() => onOpenProjectModal()}
            className="text-ink font-bold hover:text-signal-orange transition-colors uppercase tracking-wider underline underline-offset-4"
          >
            Ask an Engineer Directly →
          </button>
        </div>

      </div>
    </section>
  );
}
