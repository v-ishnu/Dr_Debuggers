/**
 * Dr. Debuggers — Services Navigation Configuration
 * Centralized data definition for services dropdown and secondary navigation.
 */

export const serviceSubmenuItems = [
  {
    id: 'hosting',
    name: 'Hosting & Cloud Infrastructure',
    code: 'SVC_HST',
    href: '/services',
    status: null,
    description: 'High-speed NVMe web hosting, Linux/Windows VPS, bare-metal servers, and cloud storage.'
  },
  {
    id: 'bulk-mailing',
    name: 'Bulk Mailing Platform',
    code: 'SVC_EML',
    href: '/services/bulk-mailing',
    status: 'coming-soon',
    statusLabel: 'Coming Soon',
    description: 'Scalable sending infrastructure, campaign management, and sender reputation tooling.'
  }
];
