/**
 * Dr. Debuggers — Verified Hosting & Infrastructure Services Data
 * Source of Truth: https://hosting.drdebuggers.com
 * 
 * All plans, specifications, starting prices, and URLs are strictly verified
 * against the live hosting platform. No fabricated pricing or specifications.
 */

export const HOSTING_BASE_URL = 'https://hosting.drdebuggers.com';

export const hostingCategories = [
  {
    id: 'web-hosting',
    code: 'HST_WEB',
    name: 'Web & cPanel Hosting',
    badge: 'NVMe Powered',
    headline: 'High-Performance Web & Application Hosting',
    description: 'Ultra-fast NVMe storage, softaculous 1-click app installers, lifetime free SSL certificates, and unlimited bandwidth on hardened Linux servers.',
    startPrice: 9,
    currency: '₹',
    billingCycle: 'month',
    url: `${HOSTING_BASE_URL}/hosting.php`,
    products: [
      {
        id: 'hst_single',
        name: 'Single Domain Hosting (HestiaCP)',
        category: 'web-hosting',
        badge: 'Popular',
        startPrice: 9,
        currency: '₹',
        billingCycle: 'month',
        description: 'Lightweight, lightning-fast web hosting managed via clean HestiaCP control panel.',
        specs: {
          websites: '1 Website',
          storage: 'Starting at 100 MB NVMe',
          bandwidth: 'Unlimited Data Transfer',
          databases: 'Unlimited Databases',
          email: 'Unlimited Email Accounts',
          ssl: 'Lifetime Free SSL'
        },
        features: [
          'High-Speed NVMe Storage',
          'Softaculous & 400+ App Installer',
          '1-Click WordPress Deployments',
          'Unlimited Subdomains'
        ],
        ctaText: 'View Hosting Plans',
        url: `${HOSTING_BASE_URL}/hosting.php`
      },
      {
        id: 'hst_multi',
        name: 'Multiple Domain Hosting',
        category: 'web-hosting',
        badge: 'Multi-Site',
        startPrice: 88,
        currency: '₹',
        billingCycle: 'month',
        description: 'Host multiple independent domains and web projects under a single unified dashboard.',
        specs: {
          websites: '5 to 10 Websites',
          storage: '2 GB to 20 GB NVMe Storage',
          bandwidth: 'Unlimited Data Transfer',
          databases: 'Unlimited Databases',
          email: 'Unlimited Email Accounts',
          ssl: 'Free SSL for all domains'
        },
        features: [
          'Independent Domain Management',
          'High Speed NVMe Servers',
          'PHP Version Selector (7.4 to 8.3)',
          'Automated Daily Backups'
        ],
        ctaText: 'View Multi-Domain Plans',
        url: `${HOSTING_BASE_URL}/multidomain_hosting.php`
      },
      {
        id: 'hst_cpanel',
        name: 'cPanel Cloud & Web Hosting',
        category: 'web-hosting',
        badge: 'Industry Standard',
        startPrice: 44,
        currency: '₹',
        billingCycle: 'month',
        description: 'Industry-standard cPanel control panel with CloudLinux isolation and maximum script compatibility.',
        specs: {
          websites: '1 to Unlimited Sites',
          storage: 'NVMe Disk Storage',
          bandwidth: 'Unmetered Bandwidth',
          databases: 'MySQL / MariaDB',
          email: 'cPanel Webmail Suite',
          ssl: 'AutoSSL Included'
        },
        features: [
          'Native cPanel & WHM Architecture',
          'CloudLinux OS Resource Isolation',
          'Node.js & Python App Selector',
          'SpamAssassin Email Protection'
        ],
        ctaText: 'Explore cPanel Plans',
        url: `${HOSTING_BASE_URL}/cpanel-hosting.php`
      }
    ]
  },
  {
    id: 'servers',
    code: 'HST_SRV',
    name: 'Virtual & Dedicated Servers',
    badge: 'Root Access',
    headline: 'Bare-Metal & Virtualized Production Infrastructure',
    description: 'Isolated high-compute nodes, NVMe and SSD storage tiers, DDoS protection, and full root access for mission-critical workloads.',
    startPrice: 87,
    currency: '₹',
    billingCycle: 'month',
    url: `${HOSTING_BASE_URL}/vps.php`,
    products: [
      {
        id: 'srv_linux_vps',
        name: 'Linux VPS (SSD & NVMe)',
        category: 'servers',
        badge: 'High Value',
        startPrice: 87,
        currency: '₹',
        billingCycle: 'month',
        description: 'Fully isolated virtual private servers running Ubuntu, Debian, or AlmaLinux with full root access.',
        specs: {
          cpu: '1 to 8 vCPUs',
          ram: '0.5 GB to 32 GB RAM',
          storage: '8 GB to 320 GB SSD / NVMe',
          port: '100 Mbit/s to 1 Gbit/s Port',
          os: 'Linux (Ubuntu / Debian / CentOS)',
          access: 'Full Root Access'
        },
        features: [
          'Hardware DDoS Protection',
          'Instant OS Reinstall & Console Access',
          'Dedicated IPv4 & IPv6 Subnet',
          'Zero Resource Contention'
        ],
        ctaText: 'View Linux VPS Plans',
        url: `${HOSTING_BASE_URL}/vps.php`
      },
      {
        id: 'srv_windows_vps',
        name: 'Windows VPS',
        category: 'servers',
        badge: 'RDP Ready',
        startPrice: 549,
        currency: '₹',
        billingCycle: 'month',
        description: 'High-performance Windows Server instances configured for Remote Desktop (RDP), ASP.NET, and enterprise tools.',
        specs: {
          cpu: '2 to 8 vCPUs',
          ram: '4 GB to 16 GB RAM',
          storage: '60 GB to 150 GB NVMe Storage',
          os: 'Windows Server 2016 / 2019 / 2022',
          network: 'High-Speed Uplink',
          access: 'Full Administrator RDP'
        },
        features: [
          'Direct Remote Desktop Protocol Access',
          'Fast NVMe I/O Performance',
          'Enterprise DDoS Filtering',
          'Optimized for .NET & SQL Server'
        ],
        ctaText: 'View Windows VPS Plans',
        url: `${HOSTING_BASE_URL}/windows-vps.php`
      },
      {
        id: 'srv_dedicated',
        name: 'Dedicated Bare-Metal Servers',
        category: 'servers',
        badge: 'Bare-Metal',
        startPrice: 5719,
        currency: '₹',
        billingCycle: 'month',
        description: 'Dedicated enterprise hardware powered by Intel Xeon E, AMD Ryzen, and AMD EPYC processors with 100% dedicated hardware resources.',
        specs: {
          cpu: 'Intel Xeon / AMD Ryzen 9 / AMD EPYC Turin',
          ram: 'Up to 256 GB ECC RAM',
          storage: 'Enterprise NVMe RAID Arrays',
          network: '1 Gbit/s to 10 Gbit/s Unmetered',
          ip: 'Dedicated Clean IPv4 Subnet',
          control: 'IPMI / iLO Out-of-Band Management'
        },
        features: [
          '100% Dedicated Compute & Memory',
          'Hardware DDoS Shielding Included',
          'Custom OS & Hypervisor Deployments',
          'Enterprise Production SLA'
        ],
        ctaText: 'View Dedicated Servers',
        url: `${HOSTING_BASE_URL}/vds.php`
      }
    ]
  },
  {
    id: 'databases-dns',
    code: 'HST_DB',
    name: 'Managed Databases & DNS',
    badge: 'Database as a Service',
    headline: 'High-Availability Database & Anycast DNS Services',
    description: 'Managed relational databases with automated persistence and ultra-low latency Anycast DNS routing.',
    startPrice: 7,
    currency: '₹',
    billingCycle: 'month',
    url: `${HOSTING_BASE_URL}/mariadb-as-a-service.php`,
    products: [
      {
        id: 'db_mariadb',
        name: 'MariaDB as a Service',
        category: 'databases-dns',
        badge: 'Managed DB',
        startPrice: 9,
        currency: '₹',
        billingCycle: 'month',
        description: 'Fully configured MariaDB instance ready for production web applications and microservices.',
        specs: {
          engine: 'MariaDB Latest Stable',
          connections: 'High-Concurrency Connection Pool',
          backups: 'Automated Snapshotting',
          access: 'Remote TCP & phpMyAdmin'
        },
        features: [
          'Optimized InnoDB Buffer Pools',
          'Remote Secure TLS Connectivity',
          'Instant Database Provisioning',
          'Isolated Process Space'
        ],
        ctaText: 'View MariaDB Plans',
        url: `${HOSTING_BASE_URL}/mariadb-as-a-service.php`
      },
      {
        id: 'db_postgresql',
        name: 'PostgreSQL as a Service',
        category: 'databases-dns',
        badge: 'Managed DB',
        startPrice: 9,
        currency: '₹',
        billingCycle: 'month',
        description: 'Robust PostgreSQL database hosting tailored for structured relational schemas and JSON query workloads.',
        specs: {
          engine: 'PostgreSQL 15 / 16',
          extensions: 'pgcrypto, uuid-ossp, hstore',
          backups: 'Automated Daily Dumps',
          access: 'Encrypted Remote Connection'
        },
        features: [
          'ACID-Compliant Relational Engine',
          'High Performance Connection Tuning',
          'Zero Maintenance Operating Overhead',
          'Seamless Integration with Web Apps'
        ],
        ctaText: 'View PostgreSQL Plans',
        url: `${HOSTING_BASE_URL}/postgreSQL-as-a-service.php`
      },
      {
        id: 'dns_service',
        name: 'Anycast DNS as a Service',
        category: 'databases-dns',
        badge: 'Fast Propagation',
        startPrice: 7,
        currency: '₹',
        billingCycle: 'month',
        description: 'Distributed DNS hosting with global Anycast nodes, sub-second propagation, and 100% uptime architecture.',
        specs: {
          zones: 'Multi-Zone DNS Records',
          types: 'A, AAAA, CNAME, MX, TXT, SRV, CAA',
          ttl: 'Custom Ultra-Low TTL Support',
          network: 'Global Anycast Infrastructure'
        },
        features: [
          'Sub-Second Global DNS Propagation',
          'DDoS-Resilient Anycast Network',
          'Intuitive Web DNS Management',
          'Seamless Reverse DNS (PTR) Support'
        ],
        ctaText: 'View DNS Plans',
        url: `${HOSTING_BASE_URL}/dns-as-a-service.php`
      }
    ]
  },
  {
    id: 'storage',
    code: 'HST_STR',
    name: 'Cloud Storage & Backups',
    badge: 'High Durability',
    headline: 'Scalable S3 Object Storage, Nextcloud & Storage Boxes',
    description: 'Encrypted off-site storage solutions for disaster recovery backups, application assets, and secure corporate file synchronization.',
    startPrice: 9,
    currency: '₹',
    billingCycle: 'month',
    url: `${HOSTING_BASE_URL}/storage-box.php`,
    products: [
      {
        id: 'str_box',
        name: 'Storage Box (Backup Storage)',
        category: 'storage',
        badge: 'Multi-Protocol',
        startPrice: 516,
        currency: '₹',
        billingCycle: 'month',
        description: 'High-capacity storage volumes accessible via FTP, SFTP, SCP, and rsync for automated server backups.',
        specs: {
          capacity: '1 TB to 10 TB Dedicated Capacity',
          protocols: 'FTP, SFTP, SCP, WebDAV, rsync',
          snapshots: 'Automated Snapshot Support',
          encryption: 'Encrypted Storage at Rest'
        },
        features: [
          'Ideal for Nightly Server Backups',
          'Compatible with restic, borg & duplicity',
          'Unmetered Inbound & Outbound Traffic',
          'Redundant Storage Array Architecture'
        ],
        ctaText: 'View Storage Box Plans',
        url: `${HOSTING_BASE_URL}/storage-box.php`
      },
      {
        id: 'str_cloud_drive',
        name: 'Cloud Drive (Nextcloud)',
        category: 'storage',
        badge: 'Team Sync',
        startPrice: 9,
        currency: '₹',
        billingCycle: 'month',
        description: 'Private, self-hosted Nextcloud file storage with desktop sync, mobile access, and document collaboration.',
        specs: {
          capacity: '10 GB to 1000 GB Storage',
          sync: 'Desktop & Mobile Sync Apps',
          sharing: 'Password-Protected Public Links',
          security: 'End-to-End Encryption Capable'
        },
        features: [
          'Full Replacement for Proprietary Clouds',
          'Web, Windows, macOS, iOS & Android Clients',
          'Built-in Document Viewer & Versioning',
          'Zero Data Mining'
        ],
        ctaText: 'View Cloud Drive Plans',
        url: `${HOSTING_BASE_URL}/cloud-drive.php`
      },
      {
        id: 'str_s3',
        name: 'S3-Compatible Object Storage',
        category: 'storage',
        badge: 'S3 API',
        startPrice: 574,
        currency: '₹',
        billingCycle: 'month',
        description: 'S3-compatible bucket storage designed for web assets, database dumps, and application media uploads.',
        specs: {
          capacity: '1 TB to 10 TB Object Buckets',
          api: 'AWS S3 Standard API Compatible',
          durability: 'Multi-Copy Redundancy',
          transfer: 'High-Bandwidth HTTP/HTTPS Edge'
        },
        features: [
          'Drop-in Replacement for AWS S3',
          'Works with AWS CLI, s3cmd, and SDKs',
          'No Hidden Egress API Request Fees',
          'Access Key & Secret Key Auth'
        ],
        ctaText: 'View S3 Storage Plans',
        url: `${HOSTING_BASE_URL}/s3-object-storage.php`
      }
    ]
  },
  {
    id: 'messaging',
    code: 'HST_MSG',
    name: 'Business Messaging & Email',
    badge: 'Communication',
    headline: 'Secure Domain Email, WhatsApp API & Chatbot Services',
    description: 'Professional domain-branded email accounts, transactional OTP SMS, and verified WhatsApp Business API integrations.',
    startPrice: 23,
    currency: '₹',
    billingCycle: 'month',
    url: `${HOSTING_BASE_URL}/email_hosting.php`,
    products: [
      {
        id: 'msg_email',
        name: 'Business Email Hosting',
        category: 'messaging',
        badge: 'Custom Domain',
        startPrice: 23,
        currency: '₹',
        billingCycle: 'email ID / month',
        description: 'Ad-free corporate email on your own domain with webmail, IMAP/POP3, and advanced spam filtering.',
        specs: {
          storage: '5 GB to 30 GB Space Per Email ID',
          protocols: 'IMAP, POP3, SMTP with SSL/TLS',
          webmail: 'Modern Responsive Webmail Suite',
          security: 'DKIM, SPF & DMARC Configured'
        },
        features: [
          'Custom Business Email Addresses',
          'Clean Deliverability & Sender Reputation',
          'Calendar, Contacts & Task Sync',
          'Compatible with Outlook, Apple Mail & Gmail'
        ],
        ctaText: 'View Email Hosting',
        url: `${HOSTING_BASE_URL}/email_hosting.php`
      },
      {
        id: 'msg_whatsapp',
        name: 'WhatsApp API & Business Messaging',
        category: 'messaging',
        badge: 'Automation',
        startPrice: 115,
        currency: '₹',
        billingCycle: 'month',
        description: 'Direct REST API integration for automated transactional WhatsApp notifications, alerts, and OTP codes.',
        specs: {
          type: 'RESTful API / Webhook Integration',
          delivery: 'Instant Real-Time Message Delivery',
          templates: 'Rich Media & Interactive Buttons',
          dashboard: 'Live Delivery Status & Analytics'
        },
        features: [
          'Send OTPs, Order Alerts & Invoices',
          'Webhook Callbacks for Inbound Replies',
          'Code Examples for Node.js, Python & PHP',
          'High Throughput Message Queuing'
        ],
        ctaText: 'View WhatsApp API Plans',
        url: `${HOSTING_BASE_URL}/sms.php?type=wap`
      },
      {
        id: 'msg_bots',
        name: 'Official WhatsApp & Telegram Chatbots',
        category: 'messaging',
        badge: 'AI & Flows',
        startPrice: 286,
        currency: '₹',
        billingCycle: 'month',
        description: 'Interactive automated conversational bots for customer support, lead qualification, and automated order updates.',
        specs: {
          channels: 'WhatsApp Official & Telegram',
          flows: 'Custom Decision Trees & Keyword Triggers',
          handoff: 'Human Agent Live Handoff',
          integration: 'CRM & Webhook Connectors'
        },
        features: [
          '24/7 Automated Customer Inquiry Responses',
          'Interactive Menus & Quick Reply Buttons',
          'Lead Capture & Telegram Notification Alerts',
          'Zero Code Flow Builder Support'
        ],
        ctaText: 'View Chatbot Plans',
        url: `${HOSTING_BASE_URL}/whatsapp-bot.php`
      }
    ]
  },
  {
    id: 'domains',
    code: 'HST_DOM',
    name: 'Domain Registration',
    badge: 'Domain Search',
    headline: 'Domain Name Search, Registration & DNS Management',
    description: 'Secure your brand identity with top-level domains (.com, .in, .org, .net, .online) with free DNS management and domain theft protection.',
    startPrice: 124,
    currency: '₹',
    billingCycle: 'year',
    url: `${HOSTING_BASE_URL}/domain.php`,
    products: [
      {
        id: 'dom_search',
        name: 'Domain Registration & Transfers',
        category: 'domains',
        badge: 'Global TLDs',
        startPrice: 124,
        currency: '₹',
        billingCycle: 'year',
        description: 'Instant domain lookup and registration across major global and country-code TLDs.',
        specs: {
          extensions: '.com (₹1048/yr), .in (₹761/yr), .online (₹124/yr)',
          dns: 'Free Anycast DNS Management',
          privacy: 'WHOIS Privacy Protection Available',
          security: 'Domain Theft Lock & 2FA Control'
        },
        features: [
          'Instant Registration & Activation',
          'Easy-to-use Nameserver Control Panel',
          'Seamless Pointing to Dr. Debuggers Hosting',
          'Zero Hidden Transfer Lock Fees'
        ],
        ctaText: 'Search Domains',
        url: `${HOSTING_BASE_URL}/domain.php`
      }
    ]
  }
];
