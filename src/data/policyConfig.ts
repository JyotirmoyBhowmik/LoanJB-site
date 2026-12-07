export interface PolicyConfig {
  ownerName: string;
  serviceName: string;
  domain: string;
  canonicalUrl: string;
  contactEmail: string;
  effectiveDate: string;
  lastUpdated: string;
  version: string;
  jurisdiction: string;
  responseDays: string;
  storageMode: 'local-only' | 'optional-sync';
  usesAnalytics: boolean;
  usesCloudflare: boolean;
  includesMobileApp: boolean;
}

export interface PolicySummaryItem {
  label: string;
  headline: string;
  detail: string;
}

export interface DataInventoryRow {
  category: string;
  examples: string;
  purpose: string;
  retention: string;
}

export interface PolicySection {
  id: string;
  number: string;
  title: string;
  navLabel: string;
  plainSummary: string;
  marginNoteTitle: string;
  marginNoteBody: string;
  paragraphs: string[];
  bullets?: string[];
  table?: DataInventoryRow[];
}

export const DEFAULT_POLICY_CONFIG: PolicyConfig = {
  ownerName: 'Jyotirmoy B',
  serviceName: 'Loan Tracker & Calculator',
  domain: 'loan.jyotirmoyb.com',
  canonicalUrl: 'https://loan.jyotirmoyb.com/privacy',
  contactEmail: 'privacy@jyotirmoyb.com',
  effectiveDate: 'December 7, 2026',
  lastUpdated: 'December 7, 2026',
  version: '1.0',
  jurisdiction: 'India & International Visitors',
  responseDays: '7 business days',
  storageMode: 'local-only',
  usesAnalytics: false,
  usesCloudflare: true,
  includesMobileApp: true,
};

export function getSummaryCommitments(config: PolicyConfig): PolicySummaryItem[] {
  return [
    {
      label: 'Collection',
      headline: 'Minimal by design',
      detail:
        config.storageMode === 'local-only'
          ? 'No account registration required. Figures you enter stay on your own device.'
          : 'Only information you deliberately submit or authorize for sync is processed.',
    },
    {
      label: 'Loan & Financial Data',
      headline: 'Private & non-commercial',
      detail:
        'Amortization figures, balances, and notes are never shared with lenders, brokers, or credit bureaus.',
    },
    {
      label: 'Tracking & Ads',
      headline: config.usesAnalytics ? 'Aggregate metrics only' : 'Zero ad trackers',
      detail: config.usesAnalytics
        ? 'Only privacy-respecting, cookieless page counts are recorded; no ad networks or cross-site tracking.'
        : 'No advertising pixels, behavioral profiling, third-party cookies, or data brokerage.',
    },
    {
      label: 'Your Control',
      headline: 'Access & deletion anytime',
      detail: `Clear local records immediately in your browser or email ${config.contactEmail} for assistance.`,
    },
  ];
}

export function buildPolicySections(config: PolicyConfig): PolicySection[] {
  const scopeSurface = config.includesMobileApp
    ? `the web application at https://${config.domain}, this privacy page (${config.canonicalUrl}), and any companion personal tools or mobile builds distributed by ${config.ownerName}`
    : `the website at https://${config.domain} and this privacy notice (${config.canonicalUrl}) operated by ${config.ownerName}`;

  const storageDescription =
    config.storageMode === 'local-only'
      ? `All loan inputs—such as principal amounts, interest rates, tenure, payment logs, and custom notes—are processed client-side and stored exclusively in your device's local browser storage (localStorage or IndexedDB). ${config.ownerName} does not operate a central database that collects or inspects your saved financial figures.`
      : `Loan inputs you enter—such as principal amounts, interest rates, tenure, payment logs, and notes—are stored locally in your browser by default. If you explicitly enable cloud backup or sign-in features, encrypted copies are stored only for the purpose of synchronizing your own records across your devices.`;

  const analyticsParagraph = config.usesAnalytics
    ? `We may record minimal, aggregated usage metrics (such as page views, viewport class, and referring domain) using privacy-focused, cookieless measurement so we can understand whether pages load reliably. These metrics never identify individual visitors and are never combined with your loan calculations.`
    : `This site does not load third-party behavioral analytics, session-replay scripts, advertising pixels, or cross-site tracking tags. Your browsing activity on ${config.domain} is not profiled or monetized.`;

  const infraList = [
    `GitHub Pages (GitHub, Inc.): Hosts and serves the static HTML, CSS, and JavaScript files for ${config.domain}. GitHub may log technical connection metadata (such as IP address and request timestamp) to maintain service integrity and comply with legal obligations, governed by the GitHub Privacy Statement.`,
  ];

  if (config.usesCloudflare) {
    infraList.push(
      `Cloudflare, Inc.: Provides authoritative DNS resolution, TLS certificate termination, and edge DDoS protection for ${config.domain}. Transient routing metadata is processed in accordance with the Cloudflare Privacy Policy.`
    );
  }

  infraList.push(
    `Direct Email Providers: If you write to ${config.contactEmail}, your message is transmitted and stored through standard email infrastructure solely to respond to your inquiry.`
  );

  const inventoryRows: DataInventoryRow[] = [
    {
      category: 'Loan & Calculation Inputs',
      examples: 'Principal, APR, tenure, EMI schedule, repayment notes',
      purpose: 'Compute schedules and persist your personal workspace',
      retention:
        config.storageMode === 'local-only'
          ? 'Local device only; until you clear site data'
          : 'Until deleted by you or account closure',
    },
    {
      category: 'Interface Preferences',
      examples: 'Currency format, display density, reading preferences',
      purpose: 'Remember display settings between visits',
      retention: 'Local device only; until cleared',
    },
    {
      category: 'Direct Correspondence',
      examples: 'Name, email address, inquiry details sent by you',
      purpose: 'Answer privacy requests or technical support messages',
      retention: 'Deleted within 90 days of resolution',
    },
    {
      category: 'Hosting & Edge Logs',
      examples: 'IP address, HTTP headers, request timestamp',
      purpose: 'Static delivery, TLS routing, and abuse prevention',
      retention: 'Controlled by GitHub Pages / DNS host (typically 7–30 days)',
    },
  ];

  return [
    {
      id: 'overview',
      number: '01',
      title: 'Overview & Scope',
      navLabel: 'Overview & Scope',
      plainSummary: `This policy explains what data ${config.domain} touches (very little) and how ${config.ownerName} protects your personal financial inputs.`,
      marginNoteTitle: 'Canonical Notice',
      marginNoteBody: `Published at ${config.canonicalUrl} for transparent inspection by users, app stores, and OAuth verifiers.`,
      paragraphs: [
        `This Privacy Policy explains how ${config.ownerName} ("we", "us", or "the site owner") handles information in connection with ${scopeSurface}. Because financial calculations and personal loan details are inherently sensitive, this service is engineered around strict data minimization and transparency.`,
        `By accessing https://${config.domain}, you acknowledge the practices described in this document. If you disagree with any part of this notice, you may discontinue use of the site and clear any locally stored browser data at any time without penalty.`,
      ],
    },
    {
      id: 'collection',
      number: '02',
      title: 'Information We Collect',
      navLabel: 'Information Collected',
      plainSummary:
        config.storageMode === 'local-only'
          ? 'We do not collect your loan numbers on a server. Only basic static-hosting logs and emails you voluntarily send reach external infrastructure.'
          : 'We collect only the records you choose to sync, emails you send us directly, and standard static-hosting security logs.',
      marginNoteTitle: 'No Credit Inquiries',
      marginNoteBody:
        'We never request government IDs, bank account logins, PAN/SSN numbers, or credit bureau pulls.',
      paragraphs: [
        storageDescription,
        `Beyond information you directly provide, visiting any static website hosted on GitHub Pages involves routine network requests that expose standard connection metadata (such as your IP address, browser user-agent, and requested URL) to our hosting and DNS providers so the page can be delivered securely.`,
      ],
      table: inventoryRows,
    },
    {
      id: 'usage',
      number: '03',
      title: 'How Information Is Used',
      navLabel: 'How Data Is Used',
      plainSummary:
        'Information is used strictly to run loan calculations, keep your preferences intact, serve the site reliably, and reply if you email us.',
      marginNoteTitle: 'Strict Purpose Limit',
      marginNoteBody:
        'Zero advertising targeting, zero automated lending decisions, and zero resale to financial institutions.',
      paragraphs: [
        `Any information processed in connection with ${config.serviceName} is used strictly for narrow, functional purposes:`,
      ],
      bullets: [
        `Performing interactive loan amortization, interest, prepayment, and repayment schedule calculations requested by you.`,
        `Preserving your chosen interface preferences and locally saved entries across sessions on your device.`,
        `Serving static assets over encrypted HTTPS connections and mitigating automated abuse or denial-of-service traffic.`,
        `Responding to direct privacy, bug-report, or support inquiries sent voluntarily to ${config.contactEmail}.`,
      ],
    },
    {
      id: 'storage-security',
      number: '04',
      title: 'Hosting, Storage & Security',
      navLabel: 'Storage & Security',
      plainSummary:
        'The site is served statically over HTTPS via GitHub Pages. Keeping your inputs on-device dramatically reduces breach exposure.',
      marginNoteTitle: 'Static Architecture',
      marginNoteBody:
        'Static hosting eliminates traditional server-side databases and reduces the attack surface for personal finance tools.',
      paragraphs: [
        `This site is published as a static web application hosted on GitHub Pages${config.usesCloudflare ? ' behind Cloudflare DNS and edge TLS protection' : ''}. All traffic between your browser and ${config.domain} is encrypted in transit using HTTPS/TLS.`,
        `While we adopt sound engineering hygiene—including minimal third-party script dependencies, strict transport encryption, and local-first state—no method of electronic transmission or client-side storage is 100% immune to risk. You are encouraged to keep your browser updated and avoid saving sensitive personal figures on shared or public computers.`,
      ],
    },
    {
      id: 'cookies',
      number: '05',
      title: 'Cookies & Local Browser Storage',
      navLabel: 'Cookies & Storage',
      plainSummary: config.usesAnalytics
        ? 'No ad cookies are set. Browser localStorage holds your preferences, and aggregate metrics run cookieless.'
        : 'No tracking or advertising cookies are used. Browser localStorage is only used for your own saved preferences and entries.',
      marginNoteTitle: 'Clearing Storage',
      marginNoteBody:
        'You can wipe all locally saved site data anytime via Browser Settings → Site Data → Clear.',
      paragraphs: [
        `We do not place third-party advertising cookies, retargeting beacons, or cross-site identifiers on your device. Where functional persistence is needed (for example, remembering your loan inputs or display preferences), the application uses standard browser storage APIs such as localStorage.`,
        analyticsParagraph,
      ],
    },
    {
      id: 'third-parties',
      number: '06',
      title: 'Third-Party Services & Disclosures',
      navLabel: 'Third-Party Services',
      plainSummary:
        'We never sell or rent your data. Only essential hosting and DNS infrastructure providers handle routine web traffic.',
      marginNoteTitle: 'Zero Brokerage',
      marginNoteBody:
        'Personal data is never sold, leased, or exchanged for monetary or advertising consideration.',
      paragraphs: [
        `${config.ownerName} does not sell, rent, trade, or otherwise disclose your personal information to marketers, loan aggregators, or data brokers. Limited technical data passes through the following essential infrastructure providers solely to keep ${config.domain} accessible:`,
      ],
      bullets: infraList,
    },
    {
      id: 'retention',
      number: '07',
      title: 'Data Retention & Deletion',
      navLabel: 'Retention & Deletion',
      plainSummary:
        'Local data stays only as long as you keep it in your browser. Support emails are purged within 90 days after resolution.',
      marginNoteTitle: 'Self-Service Erasure',
      marginNoteBody:
        'Because workspace entries live on your device, clearing browser storage deletes them immediately with no server copies left behind.',
      paragraphs: [
        `We retain personal information only for as long as strictly necessary to fulfill the purpose for which it was provided:`,
      ],
      bullets: [
        `Local browser entries remain under your sole control on your device until you delete them within the application or clear site data in your browser settings.`,
        `Direct email correspondence sent to ${config.contactEmail} is retained only while resolving your question and is permanently deleted within 90 days of resolution, or earlier upon your written request.`,
        `Automated infrastructure access logs maintained by GitHub Pages${config.usesCloudflare ? ' and Cloudflare' : ''} roll off automatically according to their respective retention schedules.`,
      ],
    },
    {
      id: 'rights',
      number: '08',
      title: 'Your Privacy Rights',
      navLabel: 'Your Privacy Rights',
      plainSummary:
        'Whether you are protected under GDPR, CCPA/CPRA, or India DPDP, you can access, correct, export, or erase any data held about you.',
      marginNoteTitle: 'Global Standards',
      marginNoteBody: `Applies equally across jurisdictions (${config.jurisdiction}) without restricting privacy rights by region.`,
      paragraphs: [
        `Depending on your location—including under the European Union General Data Protection Regulation (GDPR), the California Consumer Privacy Act (CCPA/CPRA), and India's Digital Personal Data Protection Act (DPDP Act)—you have enforceable rights regarding your personal data. We extend these baseline rights to every visitor regardless of residence:`,
      ],
      bullets: [
        `Right of Access & Portability: Request confirmation of whether any personal data about you is held and receive a copy in a structured, readable format.`,
        `Right to Rectification: Ask to correct any inaccurate or incomplete personal details contained in direct correspondence.`,
        `Right to Erasure: Request immediate deletion of emails or records we hold, and clear local device storage yourself at any time.`,
        `Right to Withdraw Consent & Non-Discrimination: Withdraw any previously granted permission without facing degraded access or retaliatory terms.`,
      ],
    },
    {
      id: 'children-updates',
      number: '09',
      title: "Children's Privacy & Policy Updates",
      navLabel: 'Children & Updates',
      plainSummary:
        'This tool is not intended for children under 13. Whenever this policy changes, we update the effective date and version number right here.',
      marginNoteTitle: 'Version History',
      marginNoteBody: `Version ${config.version} · Published ${config.lastUpdated}. Future revisions will always preserve an explicit effective date.`,
      paragraphs: [
        `${config.serviceName} is a general financial utility and is not directed to children under the age of 13 (or 16 in jurisdictions with higher digital consent thresholds). We do not knowingly collect personal information from minors. If you believe a child has submitted personal correspondence to ${config.contactEmail}, please notify us so we can delete it promptly.`,
        `We may revise this Privacy Policy periodically to reflect changes in functionality, hosting infrastructure, or applicable law. Whenever material updates are made, we will update the "Last Updated" date and version identifier at the top of ${config.canonicalUrl}.`,
      ],
    },
    {
      id: 'contact',
      number: '10',
      title: 'Contact & Data Requests',
      navLabel: 'Contact & Requests',
      plainSummary: `Reach ${config.ownerName} directly at ${config.contactEmail}. We aim to answer every privacy inquiry within ${config.responseDays}.`,
      marginNoteTitle: 'Direct Accountability',
      marginNoteBody:
        'Maintained personally without automated ticket walls—privacy requests go straight to the site owner.',
      paragraphs: [
        `If you have questions about this Privacy Policy, wish to exercise a data access or deletion right, or need verification details regarding ${config.domain}, please contact the site owner directly using the details below. Every legitimate request receives a substantive reply within ${config.responseDays}.`,
      ],
    },
  ];
}
