import React from 'react';

export default function NotFoundPage({ onNavigate }) {
  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full">
        {/* Terminal Diagnostic Card */}
        <div className="bg-dark-bg border border-dark-border shadow-2xl p-6 sm:p-8 relative">
          <div className="flex items-center justify-between border-b border-dark-border pb-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-signal-orange" />
              <div className="w-3 h-3 rounded-full bg-[#E5A50A]" />
              <div className="w-3 h-3 rounded-full bg-signal-green" />
              <span className="font-mono text-xs text-dark-muted ml-3">
                diagnostic_router.sh
              </span>
            </div>
            <span className="font-mono text-xs text-signal-orange font-bold">
              ERR_404_NOT_FOUND
            </span>
          </div>

          <div className="space-y-4 font-mono text-sm text-dark-text mb-8">
            <p className="text-white text-lg font-bold">
              404 // The requested address could not be resolved.
            </p>
            <p className="text-dark-muted text-xs leading-relaxed">
              [DIAGNOSTIC]: The endpoint requested does not correspond to an active service route, client portal, or public documentation page on the cluster.
            </p>
            <div className="p-3 bg-dark-surface border border-dark-border text-xs text-signal-green">
              STATUS: Cluster operational. Routing table updated.
            </div>
          </div>

          {/* Quick Navigation Action Grid */}
          <div className="pt-6 border-t border-dark-border flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={() => {
                onNavigate('/');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex-1 py-3 px-6 bg-white text-dark-bg hover:bg-signal-orange hover:text-white font-bold uppercase tracking-wider transition-colors text-center text-xs"
            >
              ← Return to Base
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('/services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex-1 py-3 px-6 border border-dark-border text-white hover:border-signal-orange hover:text-signal-orange font-bold uppercase tracking-wider transition-colors text-center text-xs"
            >
              Explore Services
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('/contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex-1 py-3 px-6 border border-dark-border text-white hover:border-signal-orange hover:text-signal-orange font-bold uppercase tracking-wider transition-colors text-center text-xs"
            >
              Contact Desk
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
