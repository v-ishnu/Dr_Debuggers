export const techCapabilities = [
  {
    category: "Frontend & Interfaces",
    code: "CAP_01",
    description: "Responsive, accessible, sub-second web frontends and mobile software.",
    items: [
      { name: "React", role: "Component Architecture" },
      { name: "Next.js", role: "SSR & Static Generation" },
      { name: "React Native", role: "Cross-Platform Mobile" },
      { name: "Tailwind CSS", role: "Design Systems & Styling" },
      { name: "TypeScript", role: "Static Type Verification" },
      { name: "Vite", role: "Fast Build Tooling" }
    ]
  },
  {
    category: "Backend & Systems",
    code: "CAP_02",
    description: "Resilient server applications, asynchronous workers, and custom business logic.",
    items: [
      { name: "Node.js", role: "High-Concurrency Microservices" },
      { name: "Python", role: "Data Processing & Scripting" },
      { name: "REST APIs", role: "Contract-Driven Communication" },
      { name: "GraphQL", role: "Flexible Client Data Schemas" },
      { name: "WebSockets", role: "Real-time Bi-directional Streams" },
      { name: "WordPress / PHP", role: "Enterprise CMS & Custom Plugins" }
    ]
  },
  {
    category: "Databases & Storage",
    code: "CAP_03",
    description: "ACID-compliant storage, indexing strategies, caching layers, and real-time syncing.",
    items: [
      { name: "PostgreSQL", role: "Relational Data & PostGIS" },
      { name: "MongoDB", role: "Document Storage & Catalogs" },
      { name: "Redis", role: "In-Memory Cache & Queues" },
      { name: "Supabase", role: "Auth, Realtime & Edge Functions" },
      { name: "SQLite", role: "Embedded & Edge Storage" },
      { name: "TimescaleDB", role: "Time-Series & Telemetry" }
    ]
  },
  {
    category: "DevOps & Infrastructure",
    code: "CAP_04",
    description: "Hardened hosting environments, automated delivery pipelines, and DNS/CDN routing.",
    items: [
      { name: "Linux / Debian", role: "Hardened VPS & Server OS" },
      { name: "Docker", role: "Reproducible Containers" },
      { name: "NGINX & HestiaCP", role: "Web Engine & Control Panel" },
      { name: "Cloudflare & DDoS Shield", role: "Mitigation & Anycast DNS" },
      { name: "Bare-Metal Dedicated", role: "Intel Xeon & AMD EPYC Nodes" },
      { name: "GitHub Actions", role: "Automated CI/CD Pipelines" }
    ]
  }
];
