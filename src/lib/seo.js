/**
 * Production-Grade Dynamic SEO & AEO Manager for Dr. Debuggers
 * Optimized for search engines and AI answer engines (Google AI Overviews, Perplexity, Copilot, ChatGPT, Gemini).
 */

import { faqs } from '../data/faq.js';

export const SITE_URL = import.meta.env?.VITE_SITE_URL || 'https://drdebuggers.com';

const faqStructuredData = {
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/#faq`,
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export const seoRoutes = {
  '/': {
    title: 'Dr. Debuggers — IT Solutions, Software & Digital Infrastructure',
    description: 'Dr. Debuggers builds, fixes and scales reliable web applications, custom software, backend APIs, and cloud infrastructure for modern businesses.',
    canonical: `${SITE_URL}/`,
    ogType: 'website',
    robots: 'index, follow',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: 'Dr. Debuggers',
          legalName: 'Dr. Debuggers',
          url: SITE_URL,
          logo: `${SITE_URL}/logo.svg`,
          email: 'contact@drdebuggers.com',
          description: 'IT solutions and software development company providing web development, mobile applications, backend APIs, cloud infrastructure, security hardening, and technical maintenance.',
          knowsAbout: [
            'Web Development',
            'Mobile Applications',
            'React & Next.js',
            'React Native',
            'Node.js & Python',
            'PostgreSQL & MongoDB',
            'Docker & Linux VPS',
            'API Engineering',
            'DevOps & CI/CD',
            'Security Hardening',
            'Web Hosting & cPanel',
            'Linux & Windows VPS',
            'Dedicated Bare-Metal Servers',
            'Cloud Storage & S3'
          ],
          sameAs: [
            'https://t.me/Dr_DebuggersBot',
            'https://github.com/v-ishnu/Dr_Debuggers'
          ],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'IT & Software Engineering Services',
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Web Application Development',
                  description: 'Design and development of responsive, high-performance web applications and custom websites.',
                  provider: { '@id': `${SITE_URL}/#organization` }
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Mobile Application Development',
                  description: 'Cross-platform iOS and Android mobile applications built with React Native.',
                  provider: { '@id': `${SITE_URL}/#organization` }
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Backend Architecture & APIs',
                  description: 'Scalable server-side engineering, REST and GraphQL APIs, database schemas, and microservices.',
                  provider: { '@id': `${SITE_URL}/#organization` }
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Cloud & DevOps Infrastructure',
                  description: 'Automated CI/CD pipelines, Docker containerization, and Linux VPS server provisioning.',
                  provider: { '@id': `${SITE_URL}/#organization` }
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Security & Performance Optimization',
                  description: 'OWASP vulnerability audits, SQL query tuning, and Core Web Vitals speed optimization.',
                  provider: { '@id': `${SITE_URL}/#organization` }
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Technical Support & System Maintenance',
                  description: '24/7 uptime telemetry, dependency updates, and guaranteed SLA engineering support.',
                  provider: { '@id': `${SITE_URL}/#organization` }
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Hosting & Production Infrastructure',
                  description: 'High-speed NVMe web hosting, Linux and Windows VPS servers, bare-metal dedicated servers, and S3-compatible cloud storage.',
                  provider: { '@id': `${SITE_URL}/#organization` },
                  url: 'https://hosting.drdebuggers.com'
                }
              }
            ]
          }
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          url: SITE_URL,
          name: 'Dr. Debuggers',
          description: 'IT Solutions, Software Development & Digital Infrastructure',
          publisher: {
            '@id': `${SITE_URL}/#organization`
          }
        },
        faqStructuredData
      ]
    }
  },
  '/services': {
    title: 'IT Services, Software & Hosting Infrastructure | Dr. Debuggers',
    description: 'Explore Dr. Debuggers engineering services: Full-Stack Web Development, Mobile Applications, Backend APIs, Cloud & DevOps, NVMe Web Hosting, Linux VPS, and Dedicated Servers.',
    canonical: `${SITE_URL}/services`,
    ogType: 'website',
    robots: 'index, follow',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ItemList',
          name: 'Dr. Debuggers Engineering & Infrastructure Services',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              item: {
                '@type': 'Service',
                name: 'Web Development & Web Applications',
                description: 'Fast, maintainable websites, administrative tools, and complex client-side applications.',
                provider: { '@type': 'Organization', name: 'Dr. Debuggers', url: SITE_URL }
              }
            },
            {
              '@type': 'ListItem',
              position: 2,
              item: {
                '@type': 'Service',
                name: 'Mobile Applications',
                description: 'Cross-platform mobile applications built around real business requirements.',
                provider: { '@type': 'Organization', name: 'Dr. Debuggers', url: SITE_URL }
              }
            },
            {
              '@type': 'ListItem',
              position: 3,
              item: {
                '@type': 'Service',
                name: 'Backend Architecture & APIs',
                description: 'Reliable APIs, structured database layers, and distributed micro-services.',
                provider: { '@type': 'Organization', name: 'Dr. Debuggers', url: SITE_URL }
              }
            },
            {
              '@type': 'ListItem',
              position: 4,
              item: {
                '@type': 'Service',
                name: 'Cloud & DevOps Infrastructure',
                description: 'Automated deployment pipelines, VPS infrastructure, containerization, and monitoring.',
                provider: { '@type': 'Organization', name: 'Dr. Debuggers', url: SITE_URL }
              }
            },
            {
              '@type': 'ListItem',
              position: 5,
              item: {
                '@type': 'Service',
                name: 'Security & Performance Optimization',
                description: 'Vulnerability hardening, speed audits, database query tuning, and code rescue.',
                provider: { '@type': 'Organization', name: 'Dr. Debuggers', url: SITE_URL }
              }
            },
            {
              '@type': 'ListItem',
              position: 6,
              item: {
                '@type': 'Service',
                name: 'Technical Support & System Maintenance',
                description: 'Ongoing engineering supervision, dependency updates, uptime monitoring, and SLA response.',
                provider: { '@type': 'Organization', name: 'Dr. Debuggers', url: SITE_URL }
              }
            },
            {
              '@type': 'ListItem',
              position: 7,
              item: {
                '@type': 'Service',
                name: 'Hosting & Cloud Infrastructure',
                description: 'Reliable NVMe web hosting, Linux/Windows VPS, bare-metal servers, and S3 object storage.',
                provider: { '@type': 'Organization', name: 'Dr. Debuggers', url: 'https://hosting.drdebuggers.com' },
                url: 'https://hosting.drdebuggers.com'
              }
            }
          ]
        },
        faqStructuredData
      ]
    }
  },
  '/services/bulk-mailing': {
    title: 'Bulk Mailing Platform (Coming Soon) | Dr. Debuggers',
    description: 'Upcoming high-volume bulk mailing and email delivery platform engineered by Dr. Debuggers. Scalable sending infrastructure, campaign management, and sender reputation tooling.',
    canonical: `${SITE_URL}/services/bulk-mailing`,
    ogType: 'website',
    robots: 'index, follow',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/services/bulk-mailing#webpage`,
          url: `${SITE_URL}/services/bulk-mailing`,
          name: 'Bulk Mailing Platform (Coming Soon) — Dr. Debuggers',
          description: 'Upcoming high-volume bulk mailing and email delivery platform engineered by Dr. Debuggers.',
          isPartOf: { '@id': `${SITE_URL}/#website` }
        },
        {
          '@type': 'Service',
          '@id': `${SITE_URL}/services/bulk-mailing#service`,
          name: 'Bulk Mailing Platform',
          serviceType: 'Email Delivery Infrastructure',
          description: 'Planned high-volume bulk email sending platform with dedicated IP pools, campaign management, automated warm-up schedules, and real-time bounce telemetry.',
          provider: {
            '@type': 'Organization',
            name: 'Dr. Debuggers',
            url: SITE_URL
          }
        }
      ]
    }
  },
  '/contact': {
    title: 'Contact Dr. Debuggers | Start an Engineering Engagement',
    description: 'Get in touch with the Dr. Debuggers engineering desk. Start a project, request an architecture audit, or discuss your technical infrastructure.',
    canonical: `${SITE_URL}/contact`,
    ogType: 'website',
    robots: 'index, follow',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact Dr. Debuggers',
      url: `${SITE_URL}/contact`,
      description: 'Direct communication desk for IT solutions, software development, and technical consulting.',
      mainEntity: {
        '@type': 'Organization',
        name: 'Dr. Debuggers',
        email: 'contact@drdebuggers.com',
        url: SITE_URL
      }
    }
  },
  '/404': {
    title: '404: Page Not Found | Dr. Debuggers',
    description: 'The requested page could not be found. Return to Dr. Debuggers homepage.',
    canonical: `${SITE_URL}/404`,
    ogType: 'website',
    robots: 'noindex, nofollow',
    structuredData: null
  }
};

/**
 * Apply SEO & AEO metadata and structured data dynamically
 * @param {string} pathname
 */
export function updateSEO(pathname = '/') {
  const normalizedPath = pathname.endsWith('/') && pathname.length > 1 
    ? pathname.slice(0, -1) 
    : pathname;

  const seo = seoRoutes[normalizedPath] || seoRoutes['/404'] || seoRoutes['/'];

  if (seo.title) {
    document.title = seo.title;
  }

  const setMeta = (attr, key, content) => {
    let el = document.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  const setCanonical = (href) => {
    let el = document.querySelector('link[rel="canonical"]');
    if (!el) {
      el = document.createElement('link');
      el.setAttribute('rel', 'canonical');
      document.head.appendChild(el);
    }
    el.setAttribute('href', href);
  };

  if (seo.description) {
    setMeta('name', 'description', seo.description);
    setMeta('property', 'og:description', seo.description);
    setMeta('name', 'twitter:description', seo.description);
  }

  if (seo.title) {
    setMeta('name', 'title', seo.title);
    setMeta('property', 'og:title', seo.title);
    setMeta('name', 'twitter:title', seo.title);
  }

  if (seo.canonical) {
    setCanonical(seo.canonical);
    setMeta('property', 'og:url', seo.canonical);
  }

  if (seo.robots) {
    setMeta('name', 'robots', seo.robots);
  }

  setMeta('property', 'og:type', seo.ogType || 'website');
  setMeta('property', 'og:site_name', 'Dr. Debuggers');
  setMeta('name', 'twitter:card', 'summary_large_image');

  // Inject or update JSON-LD Structured Data
  let jsonLdScript = document.querySelector('script#json-ld-structured-data');
  if (seo.structuredData) {
    if (!jsonLdScript) {
      jsonLdScript = document.createElement('script');
      jsonLdScript.id = 'json-ld-structured-data';
      jsonLdScript.type = 'application/ld+json';
      document.head.appendChild(jsonLdScript);
    }
    jsonLdScript.textContent = JSON.stringify(seo.structuredData);
  } else if (jsonLdScript) {
    jsonLdScript.remove();
  }
}
