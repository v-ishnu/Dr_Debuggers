export const principles = [
  {
    num: "01",
    title: "Build with purpose",
    subtitle: "No unnecessary complexity",
    description: "Every line of code and architectural decision must justify its existence. We avoid hype-driven tech stacks and bloated dependencies, selecting battle-tested tools that solve the specific problem cleanly."
  },
  {
    num: "02",
    title: "Solve the root problem",
    subtitle: "Fix the architecture, not just the visible error",
    description: "Patching symptoms creates recurring downtime. We profile the system from data layer to frontend execution to eliminate structural bottlenecks and flaws permanently."
  },
  {
    num: "03",
    title: "Ship reliably",
    subtitle: "Production reliability matters as much as development",
    description: "Software that only works on a developer's machine is incomplete. We build automated testing, predictable CI/CD pipelines, and health observability into every engagement from day zero."
  },
  {
    num: "04",
    title: "Keep systems maintainable",
    subtitle: "Code should remain understandable after launch",
    description: "We write clean, strictly structured, well-documented code designed for longevity. When your in-house team or future engineers inherit our systems, they can onboard in hours, not weeks."
  }
];

export const processSteps = [
  {
    step: "01",
    phase: "Understand",
    summary: "Audit & Requirements Discovery",
    details: "We examine existing repositories, server infrastructure, API contracts, and business constraints to pinpoint the exact failure points or feature requirements.",
    output: "Technical Audit Report & Architecture Blueprint"
  },
  {
    step: "02",
    phase: "Plan",
    summary: "Architecture & Scope Definition",
    details: "We define the data schemas, technology stack, security posture, deployment topology, and milestones with transparent timelines and fixed deliverables.",
    output: "Technical Specification & Milestone Schedule"
  },
  {
    step: "03",
    phase: "Build",
    summary: "System Development & Integration",
    details: "We write modular, type-safe code with continuous automated tests, adhering to strict coding standards and performance benchmarks at every commit.",
    output: "Tested Codebase & Staging Deployments"
  },
  {
    step: "04",
    phase: "Launch",
    summary: "Hardening, Deployment & Cutover",
    details: "We execute zero-downtime database migrations, configure SSL/DNS/WAF rules, set up error tracking, and verify live load metrics under real traffic.",
    output: "Production Cutover & System Verification"
  },
  {
    step: "05",
    phase: "Improve",
    summary: "Monitoring, SLA Support & Scaling",
    details: "We monitor telemetry metrics, patch upstream dependencies, optimize database queries as volume grows, and provide guaranteed support SLAs.",
    output: "Continuous Health Reports & 24/7 Monitoring"
  }
];
