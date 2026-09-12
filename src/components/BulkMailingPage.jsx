import React from 'react';

export default function BulkMailingPage({ onOpenProjectModal, onNavigate }) {
  const plannedCapabilities = [
    {
      code: 'PLN_01',
      title: 'Campaign Management',
      subtitle: 'Create, schedule, and orchestrate email campaigns.',
      description: 'Streamlined visual and HTML campaign workflows, multivariate scheduling, and automated delivery pacing designed to respect ISP thresholds.',
      deliverables: [
        'Multi-stage campaign scheduling & delivery throttle controls',
        'Clean responsive HTML & plain-text email drafting',
        'Automated sender domain rotation & workload balancing',
        'Pre-send preview and content compliance checks'
      ]
    },
    {
      code: 'PLN_02',
      title: 'Audience Management',
      subtitle: 'Organize contacts and mailing lists responsibly.',
      description: 'Custom segment filters, list cleaning integrations, automatic suppression tracking, and zero-friction compliance tools.',
      deliverables: [
        'Dynamic subscriber segmentation based on activity tags',
        'Automated global unsubscribe & suppression list management',
        'Duplicate contact detection & format sanitization',
        'Privacy-compliant subscription audit logging'
      ]
    },
    {
      code: 'PLN_03',
      title: 'Delivery Infrastructure',
      subtitle: 'Designed for reliable high-volume email delivery.',
      description: 'Dedicated MTA architecture engineered for low-latency sending queues, isolated IP pools, and predictable throughput under heavy volume.',
      deliverables: [
        'Dedicated sending IP addresses & Anycast network routing',
        'Custom SMTP relay endpoints & REST sending APIs',
        'High-concurrency distributed message queuing',
        'Zero vendor lock-in on your own sending domain'
      ]
    },
    {
      code: 'PLN_04',
      title: 'Authentication & Compliance',
      subtitle: 'Support for SPF, DKIM, and DMARC configuration.',
      description: 'Standardized security handshakes to ensure email servers recognize your domain as an authenticated and verified sender.',
      deliverables: [
        'Automated SPF record validation & DKIM 2048-bit key generation',
        'DMARC policy rollout assistance (p=none to p=reject)',
        'BIMI (Brand Indicators for Message Identification) support',
        'Feedback loop (FBL) integration across major mailbox providers'
      ]
    },
    {
      code: 'PLN_05',
      title: 'Delivery Visibility & Analytics',
      subtitle: 'Understand campaign performance and delivery activity.',
      description: 'Real-time telemetry measuring delivery confirmations, deferred attempts, bounce classifications, and recipient interaction metrics.',
      deliverables: [
        'Real-time delivery status logs (Delivered, Deferred, Bounced)',
        'Granular bounce classification (Hard vs. Soft bounce diagnostics)',
        'Open rate and link click telemetry with privacy protection',
        'Automated delivery webhook alerts for internal systems'
      ]
    },
    {
      code: 'PLN_06',
      title: 'Sending Health & Reputation',
      subtitle: 'Tools intended to help maintain responsible sending practices.',
      description: 'Automated IP warm-up ramps and sender reputation monitors to safeguard inbox placement and prevent abrupt throttling.',
      deliverables: [
        'Automated incremental IP warm-up scheduling schedules',
        'Proactive bounce rate threshold alarms and auto-pause safety',
        'Real-time ISP reputation and spam-trap risk indicators',
        'Best-practice deliverability guidance tailored to your volume'
      ]
    }
  ];

  return (
    <div className="pt-24 md:pt-32">
      
      {/* Page Header / Hero */}
      <section className="py-12 md:py-20 bg-bg border-b border-ink-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
            <span className="font-mono text-xs font-bold text-signal-orange">SERVICES // 02</span>
            <div className="h-[1px] w-8 sm:w-12 bg-ink-border" />
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Upcoming Platform
            </span>
            <span className="font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 border border-signal-orange text-signal-orange bg-signal-orange/5">
              Coming Soon
            </span>
          </div>

          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ink leading-[1.08] mb-6">
              Bulk Mailing Platform
            </h1>
            <p className="text-lg sm:text-xl text-ink-muted leading-relaxed font-normal mb-8">
              Dr. Debuggers is engineering a modern, developer-friendly platform for managing, authenticating, 
              and delivering high-volume bulk email campaigns with dedicated sending infrastructure and transparent deliverability analytics.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOpenProjectModal('Bulk Mailing Platform - Early Access')}
                className="inline-flex items-center text-xs font-mono font-bold uppercase tracking-wider px-6 py-3.5 bg-ink text-white hover:bg-signal-orange transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-orange"
              >
                <span>Get Notified on Launch</span>
                <span className="ml-2 font-mono">→</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenProjectModal('Custom Email Infrastructure Consultation')}
                className="inline-flex items-center text-xs font-mono font-bold uppercase tracking-wider px-6 py-3.5 border border-ink text-ink hover:bg-ink hover:text-white transition-colors duration-150 focus:outline-none"
              >
                <span>Talk to Our Team</span>
                <span className="ml-2 font-mono">→</span>
              </button>
            </div>

            {/* Status Indicator Footnote */}
            <div className="pt-6 mt-8 border-t border-ink-border-light flex flex-wrap items-center gap-6 text-xs font-mono text-ink-muted">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-signal-orange status-beacon inline-block" />
                <span>STATUS: ARCHITECTURE IN ACTIVE DEVELOPMENT</span>
              </div>
              <div className="text-ink-faint">
                ESTIMATED RELEASE: PLANNED
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Platform Vision Overview */}
      <section className="py-20 md:py-28 bg-bg-card border-b border-ink-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start">
            
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-signal-orange">OVERVIEW</span>
                <div className="h-[1px] w-8 bg-ink-border" />
                <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                  Engineering Rationale
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                High-Volume Delivery Without Fragile Abstractions
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed font-normal">
                Most commercial bulk mailing platforms lock customers into opaque shared IP pools, unpredictable throttling rules, 
                and punitive price cliffs. We are designing a platform centered around dedicated infrastructure control, clean APIs, 
                and observable deliverability.
              </p>
            </div>

            <div className="md:col-span-7 space-y-6">
              <div className="p-6 bg-bg border border-ink-border space-y-4 font-sans">
                <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink">
                  Core Development Focus
                </h3>
                <ul className="space-y-3 text-sm text-ink leading-relaxed">
                  <li className="flex items-start gap-3">
                    <span className="text-signal-orange font-mono font-bold mt-0.5">01/</span>
                    <div>
                      <strong className="font-semibold block text-ink">Dedicated Sending Infrastructure:</strong>
                      <span className="text-ink-muted">Tailored IP pools isolated from third-party spam cross-contamination.</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-signal-orange font-mono font-bold mt-0.5">02/</span>
                    <div>
                      <strong className="font-semibold block text-ink">Contract-Driven API & Webhook Telemetry:</strong>
                      <span className="text-ink-muted">Direct webhook event feeds for bounce notifications, unsubscribes, and deliverability metrics.</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-signal-orange font-mono font-bold mt-0.5">03/</span>
                    <div>
                      <strong className="font-semibold block text-ink">Strict Authentication Standards:</strong>
                      <span className="text-ink-muted">Built-in guidance to meet 2024+ Gmail & Yahoo bulk sender requirements out of the box.</span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="p-4 border border-ink-border bg-bg text-xs font-mono text-ink-muted flex items-center justify-between">
                <span>Looking for immediate email hosting?</span>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services');
                  }}
                  className="text-signal-orange font-bold uppercase tracking-wider hover:underline"
                >
                  View Current Hosting & Email Plans →
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Planned Capabilities Matrix */}
      <section className="py-24 md:py-32 bg-bg border-b border-ink-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-ink-border">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="font-mono text-xs font-bold text-signal-orange">CAPABILITIES</span>
                <div className="h-[1px] w-12 bg-ink-border" />
                <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                  Planned Architecture
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink">
                Planned Platform Features
              </h2>
            </div>

            <div className="mt-4 md:mt-0 font-mono text-xs text-ink-muted max-w-sm">
              Features currently in development. Specific interfaces and metrics will be finalized upon release.
            </div>
          </div>

          {/* 3-Column Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plannedCapabilities.map((item) => (
              <div
                key={item.code}
                className="bg-bg-card border border-ink-border p-6 flex flex-col justify-between hover:border-ink transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-ink-border">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-signal-orange font-bold">
                      {item.code}
                    </span>
                    <span className="font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 border border-ink-border bg-bg text-ink-faint">
                      In Development
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-ink mb-1.5">
                    {item.title}
                  </h3>
                  <div className="text-xs font-mono text-ink-muted mb-3 font-medium">
                    {item.subtitle}
                  </div>
                  <p className="text-xs text-ink-muted mb-6 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="space-y-2 pt-4 border-t border-ink-border/80">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-ink-faint font-semibold mb-2">
                      Planned Scope
                    </div>
                    {item.deliverables.map((deliv, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-ink-muted">
                        <span className="text-signal-orange font-mono font-bold mt-0.5">✓</span>
                        <span className="text-ink font-medium leading-tight">{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-6 border-t border-ink-border text-[10px] font-mono text-ink-faint uppercase tracking-wider">
                  Upcoming Module
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Early Inquiries / Dispatch Banner */}
      <section className="py-20 md:py-28 bg-dark-bg text-dark-text border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            
            <div className="md:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-signal-orange status-beacon" />
                <span className="font-mono text-xs uppercase tracking-widest text-signal-orange font-bold">
                  Early Partner Engagement
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Have specific high-volume mailing requirements?
              </h2>
              <p className="text-dark-muted font-sans text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
                If your organization is currently planning to migrate high-volume email operations, configure dedicated MTA servers, 
                or implement hardened SPF/DKIM/DMARC architecture, our systems team can provide custom consulting prior to public platform launch.
              </p>
            </div>

            <div className="md:col-span-4 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onOpenProjectModal('Bulk Mailing Platform - Early Partner')}
                className="w-full py-3 px-5 bg-white text-dark-bg hover:bg-signal-orange hover:text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors text-center"
              >
                Register Early Interest →
              </button>
              <div className="text-center font-mono text-[10px] text-dark-muted">
                Direct engineer response within 24 business hours
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
