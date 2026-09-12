import React, { useState, useEffect } from 'react';
import { getHostingCategories, getSafeHostingUrl, formatStartingPrice } from '../services/hosting.js';

export default function HostingServices() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        const data = await getHostingCategories();
        if (isMounted) {
          setCategories(data || []);
          setIsLoading(false);
        }
      } catch (err) {
        console.warn('Failed to load hosting categories:', err);
        if (isMounted) {
          setHasError(true);
          setIsLoading(false);
        }
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  const displayedCategories = selectedCategory === 'all'
    ? categories
    : categories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="hosting-services" className="py-24 md:py-32 bg-bg border-b border-ink-border scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-ink-border">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="font-mono text-xs font-bold text-signal-orange">03</span>
              <div className="h-[1px] w-12 bg-ink-border" />
              <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Infrastructure Catalog
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink">
              Hosting & Production Infrastructure
            </h2>
          </div>

          <div className="mt-4 md:mt-0 font-mono text-xs text-ink-muted max-w-sm">
            Reliable infrastructure for websites, applications, business systems and production workloads.
          </div>
        </div>

        {/* Source of Truth Disclaimer Banner */}
        <div className="mb-10 p-4 sm:p-5 bg-bg-card border border-ink-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-signal-green status-beacon flex-shrink-0" />
            <div className="text-xs font-mono text-ink">
              <strong className="font-bold">PROVISIONING CLUSTER: </strong>
              <span className="text-ink-muted">
                Official infrastructure platform at{' '}
                <a
                  href={getSafeHostingUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-signal-orange underline hover:text-signal-orange-dark font-medium"
                >
                  hosting.drdebuggers.com
                </a>
              </span>
            </div>
          </div>
          <div className="text-[11px] font-mono text-ink-faint">
            Direct Checkout • Instant Provisioning • Zero Markup
          </div>
        </div>

        {/* Error / Graceful Fallback State */}
        {hasError && (
          <div className="p-8 text-center bg-bg-card border border-ink-border my-8">
            <p className="font-mono text-sm text-ink-muted mb-4">
              Hosting plans are temporarily unavailable. Visit our hosting platform to view current plans.
            </p>
            <a
              href={getSafeHostingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-xs font-mono font-bold uppercase tracking-wider px-5 py-2.5 bg-ink text-white hover:bg-signal-orange transition-colors"
            >
              <span>Go to hosting.drdebuggers.com</span>
              <span className="ml-2">↗</span>
            </a>
          </div>
        )}

        {/* Category Filters Bar */}
        {!hasError && categories.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs font-mono">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-2 border transition-colors whitespace-nowrap uppercase tracking-wider ${
                  selectedCategory === 'all'
                    ? 'bg-ink text-white border-ink font-bold'
                    : 'bg-bg-card border-ink-border text-ink hover:border-ink'
                }`}
              >
                All Infrastructure ({categories.reduce((acc, cat) => acc + (cat.products?.length || 0), 0)})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 border transition-colors whitespace-nowrap uppercase tracking-wider flex items-center gap-2 ${
                    selectedCategory === cat.id
                      ? 'bg-ink text-white border-ink font-bold'
                      : 'bg-bg-card border-ink-border text-ink hover:border-ink'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 border ${
                    selectedCategory === cat.id
                      ? 'border-white/40 text-white'
                      : 'border-ink-border text-ink-faint'
                  }`}>
                    {cat.products?.length || 0}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-96 bg-bg-card border border-ink-border p-6" />
            ))}
          </div>
        )}

        {/* Categories & Products Feed */}
        {!isLoading && !hasError && (
          <div className="space-y-16">
            {displayedCategories.map((category) => (
              <div key={category.id} className="space-y-6">
                
                {/* Category Heading Strip */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-ink-border gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-signal-orange bg-ink-border/40 px-2 py-0.5">
                      {category.code}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-ink">
                      {category.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-ink-muted">
                      {formatStartingPrice(category.startPrice, category.currency, category.billingCycle)}
                    </span>
                    <a
                      href={getSafeHostingUrl(category.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs font-bold uppercase tracking-wider text-signal-orange hover:text-signal-orange-dark inline-flex items-center gap-1"
                    >
                      <span>Explore Category</span>
                      <span>↗</span>
                    </a>
                  </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.products?.map((product) => (
                    <article
                      key={product.id}
                      className="bg-bg-card border border-ink-border p-6 flex flex-col justify-between hover:border-ink transition-colors duration-150"
                    >
                      <div>
                        {/* Card Top Metadata */}
                        <div className="flex items-start justify-between gap-2 pb-4 mb-4 border-b border-ink-border">
                          <div>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-faint block mb-1">
                              {category.name}
                            </span>
                            <h4 className="text-lg font-bold text-ink leading-snug">
                              {product.name}
                            </h4>
                          </div>
                          {product.badge && (
                            <span className="font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 border border-ink-border bg-bg text-ink whitespace-nowrap">
                              {product.badge}
                            </span>
                          )}
                        </div>

                        {/* Price Display */}
                        <div className="mb-4">
                          <div className="flex items-baseline gap-1">
                            <span className="font-mono text-xs text-ink-muted">Starts at</span>
                            <span className="font-mono text-2xl font-bold text-ink">
                              {product.currency}{product.startPrice}
                            </span>
                            <span className="font-mono text-xs text-ink-muted">
                              /{product.billingCycle}
                            </span>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-xs text-ink-muted leading-relaxed mb-6 font-normal">
                          {product.description}
                        </p>

                        {/* Verified Specifications */}
                        {product.specs && Object.keys(product.specs).length > 0 && (
                          <div className="mb-6 space-y-1.5 p-3 bg-bg border border-ink-border/80 text-xs font-mono">
                            <div className="text-[10px] uppercase tracking-widest text-ink-faint font-semibold mb-2">
                              Verified Specifications
                            </div>
                            {Object.entries(product.specs).map(([key, val]) => (
                              <div key={key} className="flex items-center justify-between text-[11px]">
                                <span className="text-ink-muted capitalize">{key}:</span>
                                <span className="text-ink font-semibold text-right">{val}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Features Checklist */}
                        {product.features && product.features.length > 0 && (
                          <ul className="space-y-2 mb-6 text-xs text-ink-muted">
                            {product.features.map((feat, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-signal-orange font-mono font-bold mt-0.5">✓</span>
                                <span className="text-ink font-medium">{feat}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {/* Card Action Footer */}
                      <div className="pt-4 mt-6 border-t border-ink-border">
                        <a
                          href={getSafeHostingUrl(product.url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-2.5 px-4 bg-ink text-white hover:bg-signal-orange font-mono text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-orange"
                        >
                          <span>{product.ctaText || 'Configure & View Plan'}</span>
                          <span>↗</span>
                        </a>
                        <div className="mt-2 text-center">
                          <span className="font-mono text-[10px] text-ink-faint">
                            Direct provisioning on hosting.drdebuggers.com
                          </span>
                        </div>
                      </div>

                    </article>
                  ))}
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
