export const projects = [
  {
    id: "proj-apex",
    index: "01",
    title: "Apex Logistics Dispatch Kernel",
    client: "Apex Freight Logistics",
    category: "Real-time Operations Engine",
    scope: ["Backend Architecture", "React Frontend", "PostgreSQL", "WebSockets"],
    year: "2025",
    summary: "Re-engineered a legacy dispatch platform handling 14,000+ daily freight movements. Replaced blocking cron jobs with event-driven WebSocket streams and sub-100ms route dispatch calculations.",
    metrics: [
      { label: "Dispatch Latency", value: "< 85ms", change: "92% reduction" },
      { label: "Daily Transactions", value: "14,200+", change: "Zero data drift" },
      { label: "Uptime (12 Mo)", value: "99.98%", change: "Zero unmanaged outages" }
    ],
    architecture: "Event-driven Node.js worker pool, PostgreSQL with PostGIS geospatial indexing, Redis pub/sub queue, and an ultra-lean React administrative control console."
  },
  {
    id: "proj-kroma",
    index: "02",
    title: "Kroma Headless Commerce Engine",
    client: "Kroma Industrial Supply",
    category: "High-Performance B2B Web Application",
    scope: ["Next.js", "Headless CMS", "ERP Integration", "Cloudflare Edge"],
    year: "2025",
    summary: "Transformed an outdated multi-tenant catalog of 85,000 SKU parts into a sub-second headless portal integrated with SAP inventory feeds and dynamic tiered pricing.",
    metrics: [
      { label: "Page Load Time", value: "0.42s", change: "From 4.8s legacy" },
      { label: "Search Indexing", value: "85K SKUs", change: "Instant full-text query" },
      { label: "Lighthouse Score", value: "99/100", change: "Perfect Web Vitals" }
    ],
    architecture: "Static site generation with incremental ISR on Cloudflare Workers, Algolia custom search integration, and resilient webhook syncing with on-prem ERP."
  },
  {
    id: "proj-vortex",
    index: "03",
    title: "Vortex Telemetry & Sensor Platform",
    client: "Vortex Precision Instruments",
    category: "IoT Ingestion & Monitoring",
    scope: ["Time-Series DB", "Docker Cluster", "API Gateway", "Grafana Dashboard"],
    year: "2024",
    summary: "Engineered an industrial telemetry ingest pipeline capturing 2.4 million sensor data points per hour from environmental climate control units across 42 facilities.",
    metrics: [
      { label: "Ingestion Throughput", value: "2.4M pts/hr", change: "Zero packet loss" },
      { label: "Anomaly Detection", value: "< 2.0s", change: "Automated SMS/Email alerts" },
      { label: "Infrastructure Cost", value: "-44%", change: "Optimized TimescaleDB schema" }
    ],
    architecture: "Lightweight Golang ingest proxy, TimescaleDB time-series storage, automated retention tiers, and bespoke diagnostic visualization panels."
  },
  {
    id: "proj-cipher",
    index: "04",
    title: "CipherZero API Gateway & Auth Shield",
    client: "CipherPay Distributed FinTech",
    category: "Security Hardening & Middleware",
    scope: ["OAuth2 / OIDC", "Rate Limiting", "Linux Hardening", "Pen-testing"],
    year: "2024",
    summary: "Built a hardened authentication gateway and proxy layer to mitigate DDoS attacks and credential stuffing, achieving compliance with SOC2 Type II and PCI-DSS requirements.",
    metrics: [
      { label: "Malicious Requests Blocked", value: "1.8M/mo", change: "Zero false positives on auth" },
      { label: "Auth Token Verification", value: "1.8ms", change: "In-memory JWT validation" },
      { label: "Security Compliance", value: "100%", change: "Passed external Tier-1 audit" }
    ],
    architecture: "NGINX OpenResty with Lua scripting, Redis token revocation lists, distributed rate limiting by fingerprint, and automated fail2ban infrastructure."
  }
];
