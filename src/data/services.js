export const services = [
  {
    id: "01",
    code: "SVC_WEB",
    title: "Web Development & Web Applications",
    subtitle: "Fast, maintainable websites, administrative tools, and complex client-side applications.",
    description: "We build responsive web frontends with clean semantic architecture, rapid initial load speeds, and scalable state management. No fragile abstractions—only clean, high-performance web systems tailored to business workflows.",
    deliverables: [
      "Custom React / Next.js Web Applications",
      "Headless CMS & Custom WordPress Deployments",
      "High-Performance Marketing & Corporate Sites",
      "Internal Portals, Dashboards & ERP Frontends",
      "PWA (Progressive Web Apps) & Offline Resilience"
    ],
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS", "WordPress Engine", "Vite"],
    leadTime: "2 to 8 weeks"
  },
  {
    id: "02",
    code: "SVC_MOB",
    title: "Mobile Applications",
    subtitle: "Cross-platform mobile applications built around real user needs and business processes.",
    description: "Native-grade iOS and Android mobile software with zero bloat. We prioritize battery efficiency, offline synchronization, smooth touch response, and seamless backend API integration.",
    deliverables: [
      "Cross-Platform iOS & Android Apps (React Native)",
      "App Store & Google Play Submission & Compliance",
      "Real-time Push Notifications & WebSockets",
      "Offline-First SQLite / Local Data Sync",
      "Mobile Device Hardware & Camera Integrations"
    ],
    tech: ["React Native", "Expo", "iOS / Android SDK", "SQLite", "Firebase / Supabase"],
    leadTime: "4 to 12 weeks"
  },
  {
    id: "03",
    code: "SVC_API",
    title: "Backend Architecture & APIs",
    subtitle: "Reliable APIs, structured database layers, and distributed micro-services.",
    description: "Robust server-side engineering designed for concurrency, data consistency, and effortless maintenance. We design clear REST and GraphQL contracts with strict type boundaries and high security.",
    deliverables: [
      "RESTful & GraphQL API Development",
      "Relational & Document Database Schema Design",
      "Authentication & OAuth2 / Role-Based Access Control",
      "Third-Party Payment & ERP Integrations (Stripe, QuickBooks, CRMs)",
      "Background Queues, Batch Workers & Cron Jobs"
    ],
    tech: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Redis", "Supabase", "REST / GraphQL"],
    leadTime: "3 to 10 weeks"
  },
  {
    id: "04",
    code: "SVC_OPS",
    title: "Cloud & DevOps Infrastructure",
    subtitle: "Automated deployment pipelines, VPS infrastructure, containerization, and monitoring.",
    description: "We set up reliable, observable hosting environments on AWS, DigitalOcean, Hetzner, or bare-metal VPS. Automated CI/CD pipelines ensure zero-downtime updates and predictable rollbacks.",
    deliverables: [
      "Containerized Environments (Docker / Compose)",
      "VPS Provisioning (Ubuntu / Debian, NGINX, TLS/SSL)",
      "Automated CI/CD Workflows (GitHub Actions, GitLab CI)",
      "Cloudflare CDN, WAF, DNS & Edge Caching",
      "Log Aggregation & Prometheus / Grafana Monitoring"
    ],
    tech: ["Docker", "Linux / Ubuntu", "NGINX", "AWS", "DigitalOcean", "Cloudflare", "GitHub Actions"],
    leadTime: "1 to 4 weeks"
  },
  {
    id: "05",
    code: "SVC_SEC",
    title: "Security & Performance Optimization",
    subtitle: "Vulnerability hardening, speed audits, database query tuning, and code rescue.",
    description: "When applications slow down or suffer stability incidents, we diagnose bottlenecks down to the database query and render cycle. We patch vulnerabilities, eliminate memory leaks, and optimize throughput.",
    deliverables: [
      "Core Web Vitals & PageSpeed Optimization",
      "SQL Query Profiling & Database Index Tuning",
      "OWASP Security Audits & Code Remediation",
      "Server Hardening (SSH keys, Firewall, Rate Limiting)",
      "Legacy Codebase Refactoring & Technical Debt Cleanup"
    ],
    tech: ["Lighthouse", "SQL Profilers", "OWASP Tools", "Security Headers", "Fail2Ban", "UFW"],
    leadTime: "1 to 3 weeks"
  },
  {
    id: "06",
    code: "SVC_MNT",
    title: "Technical Support & System Maintenance",
    subtitle: "Ongoing engineering supervision, dependency updates, uptime monitoring, and issue resolution.",
    description: "Digital systems require continuous care to remain secure and dependable. We act as your dedicated engineering team for maintenance, rapid bug resolution, server updates, and infrastructure scaling.",
    deliverables: [
      "24/7 Automated Uptime & Error Telemetry Alerts",
      "Scheduled Framework & Dependency Security Patches",
      "Automated Daily & Offsite Database Backups",
      "Guaranteed SLA Response Times for Critical Bugs",
      "Monthly Engineering Hours for Iterative Enhancements"
    ],
    tech: ["Uptime Kuma", "Sentry", "Bespoke Telemetry", "Automated Backups", "SLA Guarantees"],
    leadTime: "Ongoing Retainer"
  },
  {
    id: "07",
    code: "SVC_HST",
    title: "Hosting & Cloud Infrastructure",
    subtitle: "High-speed NVMe web hosting, Linux/Windows VPS, bare-metal servers, and S3 storage.",
    description: "Enterprise-grade hosting infrastructure backed by ultra-fast NVMe storage, unmetered bandwidth, and robust DDoS mitigation. Directly provision single-domain apps, multi-tenant cPanel clusters, or bare-metal dedicated servers via our hosting platform.",
    deliverables: [
      "HestiaCP & cPanel Web Hosting (NVMe, Free SSL, 1-Click Apps)",
      "High-Performance Linux & Windows VPS (Full Root, DDoS Shield)",
      "Dedicated Bare-Metal Servers (Intel Xeon & AMD EPYC)",
      "Managed Databases (MariaDB, PostgreSQL) & Anycast DNS",
      "S3-Compatible Object Storage & Nextcloud Cloud Drive"
    ],
    tech: ["Linux / Debian", "HestiaCP", "cPanel", "NVMe Storage", "AMD EPYC", "S3 Storage", "DDoS Shield"],
    leadTime: "Instant Provisioning",
    externalUrl: "https://hosting.drdebuggers.com"
  }
];

