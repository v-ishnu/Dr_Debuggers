import React, { useState } from 'react';

export default function Hero({ onOpenProjectModal }) {
  const [activeTab, setActiveTab] = useState('status');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState('ALL SYSTEMS OPERATIONAL (0 ERRORS)');

  const handleRunScan = () => {
    setIsScanning(true);
    setScanResult('PROFILING ARCHITECTURE & REPOSITORIES...');
    setTimeout(() => {
      setScanResult('DB POOL: 100% HEALTHY • 0 UNRESOLVED VULNERABILITIES • 100% UPTIME');
      setIsScanning(false);
    }, 1200);
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 border-b border-ink-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Typography & Intent */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            
            <div>
              {/* Category Eyebrow */}
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="w-1.5 h-1.5 bg-signal-orange" />
                <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                  IT Solutions / Software Engineering / Infrastructure
                </span>
              </div>

              {/* Main Display Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ink leading-[1.08] mb-6">
                We build, fix and scale digital systems.
              </h1>

              {/* Supporting Copy */}
              <p className="text-lg md:text-xl text-ink-muted leading-relaxed max-w-2xl mb-10 font-normal">
                Dr. Debuggers helps businesses turn complex technical problems into reliable software, 
                high-performance infrastructure, and maintainable digital operations.
              </p>
            </div>

            {/* CTAs & Meta Specs */}
            <div className="pt-2 border-t border-ink-border-light">
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <button
                  onClick={() => onOpenProjectModal()}
                  type="button"
                  className="inline-flex items-center text-sm font-mono font-medium tracking-wide uppercase px-6 py-3.5 bg-ink text-white hover:bg-signal-orange transition-colors duration-150 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-orange"
                >
                  <span>Start a Project</span>
                  <span className="ml-3 font-mono">→</span>
                </button>

                <a
                  href="#services"
                  className="inline-flex items-center text-sm font-mono tracking-wide uppercase px-6 py-3.5 border border-ink text-ink hover:bg-ink hover:text-white transition-colors duration-150"
                >
                  <span>Explore Services</span>
                  <span className="ml-2">↓</span>
                </a>
              </div>

              {/* Key Specs Footnote */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-ink-border text-xs font-mono text-ink-muted">
                <div>
                  <span className="block text-ink font-bold text-sm">B2B & Startups</span>
                  <span className="text-ink-faint">Full-cycle Engineering</span>
                </div>
                <div>
                  <span className="block text-ink font-bold text-sm">Rapid Response</span>
                  <span className="text-ink-faint">Direct Senior Engineers</span>
                </div>
                <div>
                  <span className="block text-ink font-bold text-sm">Clean Handoff</span>
                  <span className="text-ink-faint">0 Vendor Lock-in</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Restrained Technical Diagnostics Panel */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-dark-bg border border-dark-border text-dark-text p-6 shadow-2xl font-mono relative">
              
              {/* Terminal Title Bar */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-dark-border">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F] inline-block" />
                  <span className="ml-2 text-xs text-dark-muted tracking-wider">DR_DEBUGGER_KERNEL v2.4.0</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-signal-green status-beacon" />
                  <span className="text-[10px] text-signal-green uppercase">LIVE</span>
                </div>
              </div>

              {/* Mode Switcher */}
              <div className="flex border-b border-dark-border mb-5 text-xs">
                <button
                  type="button"
                  onClick={() => setActiveTab('status')}
                  className={`px-3 py-2 uppercase tracking-wider font-mono transition-colors ${
                    activeTab === 'status'
                      ? 'border-b-2 border-signal-orange text-white font-bold bg-dark-surface'
                      : 'text-dark-muted hover:text-dark-text'
                  }`}
                >
                  System Telemetry
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('pipeline')}
                  className={`px-3 py-2 uppercase tracking-wider font-mono transition-colors ${
                    activeTab === 'pipeline'
                      ? 'border-b-2 border-signal-orange text-white font-bold bg-dark-surface'
                      : 'text-dark-muted hover:text-dark-text'
                  }`}
                >
                  Core Directives
                </button>
              </div>

              {/* Tab 1: System Telemetry */}
              {activeTab === 'status' && (
                <div className="space-y-4 text-xs">
                  <div className="flex justify-between items-center py-1.5 border-b border-dark-border/60">
                    <span className="text-dark-muted">API_GATEWAY</span>
                    <span className="text-signal-green flex items-center gap-2">
                      <span>ONLINE</span>
                      <span className="text-[10px] text-dark-muted font-normal">14ms latency</span>
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1.5 border-b border-dark-border/60">
                    <span className="text-dark-muted">DATABASE_POOL</span>
                    <span className="text-signal-green flex items-center gap-2">
                      <span>HEALTHY</span>
                      <span className="text-[10px] text-dark-muted font-normal">Pool: 8/100</span>
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1.5 border-b border-dark-border/60">
                    <span className="text-dark-muted">DEPLOY_PIPELINE</span>
                    <span className="text-white flex items-center gap-2">
                      <span className="text-signal-orange">READY</span>
                      <span className="text-[10px] text-dark-muted font-normal">CI/CD PASS</span>
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1.5 border-b border-dark-border/60">
                    <span className="text-dark-muted">SECURITY_FIREWALL</span>
                    <span className="text-signal-green flex items-center gap-2">
                      <span>ACTIVE</span>
                      <span className="text-[10px] text-dark-muted font-normal">0 Threat Blocks</span>
                    </span>
                  </div>

                  {/* Interactive Diagnostic Output Box */}
                  <div className="mt-5 p-3 bg-dark-surface border border-dark-border/80 text-[11px] text-dark-muted">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-signal-orange font-bold">DIAGNOSTIC_TRACE:</span>
                      <span className="text-[10px] text-dark-muted">PID: 84920</span>
                    </div>
                    <div className="text-white font-mono text-[11px] break-words">
                      {scanResult}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleRunScan}
                      disabled={isScanning}
                      className="w-full py-2 px-3 border border-dark-border hover:border-signal-orange text-xs text-center uppercase tracking-wider text-dark-text hover:text-signal-orange transition-colors flex items-center justify-center gap-2"
                    >
                      {isScanning ? (
                        <>
                          <span className="w-2 h-2 rounded-full bg-signal-orange animate-ping" />
                          <span>Running Audit...</span>
                        </>
                      ) : (
                        <>
                          <span>▶ Run Diagnostic Scan</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Tab 2: Core Directives */}
              {activeTab === 'pipeline' && (
                <div className="space-y-3 text-xs">
                  <div className="p-2.5 bg-dark-surface border-l-2 border-signal-orange">
                    <div className="flex justify-between font-bold text-white mb-0.5">
                      <span>01 / BUILD</span>
                      <span className="text-[10px] text-signal-orange">ARCHITECT</span>
                    </div>
                    <p className="text-[11px] text-dark-muted font-sans">
                      Clean full-stack web and mobile apps, databases, and microservices.
                    </p>
                  </div>

                  <div className="p-2.5 bg-dark-surface border-l-2 border-white">
                    <div className="flex justify-between font-bold text-white mb-0.5">
                      <span>02 / DEBUG</span>
                      <span className="text-[10px] text-dark-muted">ISOLATE</span>
                    </div>
                    <p className="text-[11px] text-dark-muted font-sans">
                      Root cause eradication: memory leaks, query locks, broken integrations.
                    </p>
                  </div>

                  <div className="p-2.5 bg-dark-surface border-l-2 border-signal-green">
                    <div className="flex justify-between font-bold text-white mb-0.5">
                      <span>03 / DEPLOY</span>
                      <span className="text-[10px] text-signal-green">AUTOMATE</span>
                    </div>
                    <p className="text-[11px] text-dark-muted font-sans">
                      Zero-downtime VPS & cloud infrastructure, Docker, CI/CD, SSL, and DNS.
                    </p>
                  </div>

                  <div className="p-2.5 bg-dark-surface border-l-2 border-signal-blue">
                    <div className="flex justify-between font-bold text-white mb-0.5">
                      <span>04 / SCALE</span>
                      <span className="text-[10px] text-signal-blue">OPTIMIZE</span>
                    </div>
                    <p className="text-[11px] text-dark-muted font-sans">
                      Caching layers, horizontal sharding, load balancing, and 24/7 SLA telemetry.
                    </p>
                  </div>
                </div>
              )}

              {/* Bottom Telemetry Bar */}
              <div className="mt-5 pt-3 border-t border-dark-border flex items-center justify-between text-[10px] text-dark-muted">
                <span>MEM: 142MB / 512MB</span>
                <span>REGION: GLOBAL_EDGE</span>
                <span className="text-signal-green">SECURE</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
