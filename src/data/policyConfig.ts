export const CONTACT_EMAIL = 'support@jyotirmoyb.com';

/**
 * Set to your published Google Play Store listing URL once live, e.g.:
 * 'https://play.google.com/store/apps/details?id=com.jyotirmoyb.loan'
 * Leave empty ('') to show the "Coming soon on Google Play" state.
 */
export const STORE_URL = '';

export interface PolicyConfig {
  ownerName: string;
  serviceName: string;
  appPackage: string;
  appVersion: string;
  appVersionNumber: string;
  appBuildNumber: number;
  appCategory: string;
  targetAudience: string;
  repoUrl: string;
  domain: string;
  canonicalUrl: string;
  contactEmail: string;
  storeUrl: string;
  effectiveDate: string;
  lastUpdated: string;
  lastUpdatedIso: string;
  jurisdiction: string;
  responseDays: string;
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

export const POLICY_CONFIG: PolicyConfig = {
  ownerName: 'Jyotirmoy Bhowmik',
  serviceName: 'LoanJB: EMI, Tax & SIP Tools',
  appPackage: 'com.jyotirmoyb.loan',
  appVersion: '4.0 (Build 4)',
  appVersionNumber: '4.0',
  appBuildNumber: 4,
  appCategory: 'Tools',
  targetAudience: '18 and older',
  repoUrl: 'https://github.com/JyotirmoyBhowmik/LoanJB',
  domain: 'loan.jyotirmoyb.com',
  canonicalUrl: 'https://loan.jyotirmoyb.com/privacy',
  contactEmail: CONTACT_EMAIL,
  storeUrl: STORE_URL,
  effectiveDate: 'December 7, 2026',
  lastUpdated: 'December 7, 2026',
  lastUpdatedIso: '2026-12-07',
  jurisdiction: 'India (DPDP Act) & Worldwide Users',
  responseDays: '7 business days',
};

export function getSummaryCommitments(): PolicySummaryItem[] {
  return [
    {
      label: 'Offline-First',
      headline: 'No account required',
      detail:
        'All functionality is available without sign-in or special access. Zero phone, PAN, Aadhaar, or bank credentials needed.',
    },
    {
      label: 'Zero Telemetry & Ads',
      headline: 'No ads or tracking SDKs',
      detail:
        'No advertising networks, no Advertising ID access, no analytics SDKs, no crash telemetry, and no data brokers.',
    },
    {
      label: 'On-Device Crypto',
      headline: 'Android Keystore AES-256-GCM',
      detail:
        'Saved loans stay inside Android Room & DataStore. App Lock PINs, API keys, and .enc backups use an Android Keystore AES-256-GCM wrapper.',
    },
    {
      label: 'Cloud Backup Blocked',
      headline: 'Instant local wipe',
      detail:
        'Android Auto Backup explicitly excludes LoanJB databases. Erase everything anytime under Profile → Reset All Local Data.',
    },
  ];
}

export function buildPolicySections(config: PolicyConfig): PolicySection[] {
  const inventoryRows: DataInventoryRow[] = [
    {
      category: 'Saved Loans, EMIs & Financial Inputs',
      examples: 'Principal, APR, tenure, prepayments, tax inputs, savings goals',
      purpose: 'Compute amortization schedules and persist personal workspace locally',
      retention: 'On-device Room SQLite only; until deleted or app uninstalled',
    },
    {
      category: 'Rate Overrides & Preferences',
      examples: 'Custom interest rates, imported JSON bundles, bookmarks, theme',
      purpose: 'Apply 4-tier offline rate resolution and display defaults',
      retention: 'On-device Jetpack DataStore; resettable with one tap',
    },
    {
      category: 'App Lock PIN & Optional API Keys',
      examples: 'PBKDF2 PIN hash, user-supplied ExchangeRate/Metalprice/Twelve Data key',
      purpose: 'Local device lock and optional user-initiated public quote fetch',
      retention: 'Encrypted on-device via Android Keystore AES-256-GCM wrapper',
    },
    {
      category: 'Optional Public Reference GET Requests',
      examples: 'rates.json, schemes.json, taxslabs.json, articles.json, AMFI NAVAll.txt',
      purpose: 'Refresh public RBI/MoF/CBDT benchmarks and mutual fund NAVs on demand',
      retention: 'Read-only HTTP GET; zero personal inputs transmitted',
    },
    {
      category: 'Website Hosting & Direct Support Email',
      examples: 'GitHub Pages / Cloudflare edge routing logs; emails sent by you',
      purpose: 'Deliver this static privacy page securely and reply to inquiries',
      retention: 'Host logs 7–30 days; support emails deleted within 90 days',
    },
  ];

  const networkBullets = [
    'Public rate and tax configuration files (rates.json, schemes.json, taxslabs.json, articles.json) from the configured public repository.',
    'Public daily mutual fund Net Asset Value (NAV) listings from AMFI (NAVAll.txt) via a streaming parser cached locally in Room.',
    'Optional public market quotes strictly when you explicitly supply your own personal API key for a supported provider (ExchangeRate-API, MetalpriceAPI, or Twelve Data).',
  ];

  return [
    {
      id: 'offline-no-account',
      number: '01',
      title: 'Works Offline — No Account Required',
      navLabel: 'Offline & No Account',
      plainSummary:
        'Every calculator in LoanJB works 100% offline with all functionality available without sign-in. You never share an email, phone number, PAN, Aadhaar, or bank details.',
      marginNoteTitle: 'Google Play Package',
      marginNoteBody: `${config.serviceName} (${config.appPackage}) · App version ${config.appVersion} · ${config.appCategory} category.`,
      paragraphs: [
        `This Privacy Policy governs ${config.serviceName} (Android package ${config.appPackage}, app version ${config.appVersion}), developed and published independently by ${config.ownerName}, together with this official documentation website at https://${config.domain}. This notice is permanently published at ${config.canonicalUrl} and accessible directly inside the app under Profile → About, Privacy Policy & Terms.`,
        'All functionality in LoanJB is available without sign-in or special access. You do not need to create an account or provide an email address, phone number, PAN, Aadhaar, or bank account credentials. Every loan, deposit, mutual fund, retirement, and income tax calculator works completely offline using bundled, versioned JSON configuration files.',
      ],
    },
    {
      id: 'zero-tracking',
      number: '02',
      title: 'Zero Analytics, Ads, or Tracking',
      navLabel: 'Zero Tracking & Ads',
      plainSummary:
        'LoanJB contains no ads, no Advertising ID access, no analytics SDKs, no crash telemetry, and no data brokers. Your numbers never leave your device.',
      marginNoteTitle: 'Play Data Safety',
      marginNoteBody:
        'All 14 Google Play Data Safety categories are officially declared Not Collected and Not Shared.',
      paragraphs: [
        'LoanJB contains no advertisements, no ad networks, no analytics SDKs, no crash-telemetry trackers, and no third-party data brokers. The app does not access the Google Advertising ID, hardware device identifiers, location, contacts, SMS messages, or behavioral usage profiles.',
        'Your income figures, loan amounts, EMI schedules, prepayment logs, tax simulations, and savings goals never leave your device. Local crash diagnostics (GlobalErrorHandler) are redacted of financial numbers and personal details and remain strictly in private local storage for your own inspection.',
      ],
      table: inventoryRows,
    },
    {
      id: 'optional-network',
      number: '03',
      title: 'Optional Network Requests (GET-Only Public Data)',
      navLabel: 'Optional Network Calls',
      plainSummary:
        'Network access is completely optional and can be turned off anytime under Profile → Data & Rates. When refreshed, LoanJB only performs read-only GET requests for public rates and AMFI NAVs.',
      marginNoteTitle: 'Zero Uploads',
      marginNoteBody:
        'LoanJB never sends your saved loans, income, or personal parameters in any outbound network request.',
      paragraphs: [
        'Network access in LoanJB is strictly optional and can be disabled at any time under Profile → Data & Rates. When enabled—or when you manually tap Refresh—LoanJB performs anonymous, read-only HTTPS GET requests exclusively to fetch public reference data:',
      ],
      bullets: networkBullets,
    },
    {
      id: 'local-encryption',
      number: '04',
      title: 'Local-Only Storage & On-Device Encryption',
      navLabel: 'Storage & Encryption',
      plainSummary:
        'Everything stays inside your private Android app sandbox. PIN hashes, optional API keys, and exported backups are encrypted using an Android Keystore AES-256-GCM wrapper.',
      marginNoteTitle: 'Hardware Keystore',
      marginNoteBody:
        'Uses an Android Keystore AES-256-GCM wrapper for local secrets and PBKDF2-HMAC-SHA256 + AES-256-GCM for exported backups.',
      paragraphs: [
        "Saved loans, payment history, comparison scenarios, rate overrides, imported JSON update bundles, article bookmarks, and preferences are stored strictly inside your device's private Android app sandbox using Room SQLite (v5) and Jetpack DataStore.",
      ],
      bullets: [
        'Optional App Lock PIN hashes (PBKDF2-HMAC-SHA256) and optional user-supplied market API keys are encrypted on-device using an Android Keystore AES-256-GCM wrapper.',
        'Manual .enc backups that you choose to export are encrypted locally with a password you choose using PBKDF2-HMAC-SHA256 and AES-256-GCM via the zero-permission Android Storage Access Framework.',
        'PDF reports, CSV ledgers, and shareable text summaries are generated entirely on-device and shared only when you explicitly invoke the Android share sheet or file picker.',
      ],
    },
    {
      id: 'cloud-backup-excluded',
      number: '05',
      title: 'Android Cloud Backup Exclusion',
      navLabel: 'Cloud Backup Exclusion',
      plainSummary:
        'LoanJB explicitly opts out of Android Google Drive Auto Backup and device-to-device transfers so your private financial database is never uploaded behind the scenes.',
      marginNoteTitle: 'Explicit Manifest Rules',
      marginNoteBody:
        'Enforced via res/xml/backup_rules.xml and res/xml/data_extraction_rules.xml.',
      paragraphs: [
        "Android Auto Backup and Device-to-Device transfer configuration files (backup_rules.xml and data_extraction_rules.xml) explicitly exclude LoanJB's Room database (loanjb_database*), Jetpack DataStore preferences, and Android Keystore encrypted preference files (loanjb_secure_prefs.xml).",
        'This safeguard ensures your personal financial records are never silently uploaded to unencrypted cloud backups without your deliberate action via password-encrypted manual export.',
      ],
    },
    {
      id: 'app-lock-screen',
      number: '06',
      title: 'App Lock & Screen Protection',
      navLabel: 'App Lock & Security',
      plainSummary:
        'Protect your financial plans on shared devices with Biometric/PIN App Lock and FLAG_SECURE screenshot blocking. Biometric checks stay inside Android OS.',
      marginNoteTitle: 'BiometricPrompt',
      marginNoteBody:
        'LoanJB never accesses, reads, or stores raw fingerprint or face biometric templates.',
      paragraphs: [
        'Under Profile → Privacy & Security, you can enable Biometric / 4-digit PIN App Lock and Block Screenshots (WindowManager.LayoutParams.FLAG_SECURE) to prevent shoulder surfing, recent-apps thumbnail previews, and unintended screenshots on shared devices.',
        "Biometric authentication is delegated exclusively to Android's system BiometricPrompt API. LoanJB receives only a local pass/fail signal from Android and never accesses raw biometric data.",
      ],
    },
    {
      id: 'audience-non-government',
      number: '07',
      title: 'Target Audience, Non-Government & Financial Disclosure',
      navLabel: 'Audience & Disclosures',
      plainSummary:
        'LoanJB is designed for adults aged 18+. It is an independent personal finance calculator—not a government app, bank, NBFC, or lending platform.',
      marginNoteTitle: 'Play Declarations',
      marginNoteBody: `Target audience: ${config.targetAudience} · Non-government app · Educational calculator only.`,
      paragraphs: [
        `${config.serviceName} is intended for adults aged ${config.targetAudience} and is not directed to children under 18. We do not knowingly collect personal information from minors.`,
        'LoanJB is an independent educational planning tool. It is not affiliated with, endorsed by, or representative of the Reserve Bank of India (RBI), the Ministry of Finance, India Post, the Income Tax Department (CBDT), or any government entity. Benchmark rates and tax slabs are cited transparently from public official notifications. LoanJB does not originate, broker, or facilitate loans and does not provide SEBI-registered investment or tax advice.',
      ],
    },
    {
      id: 'website-hosting',
      number: '08',
      title: 'Privacy of This Website — Zero Cookies & Zero Third-Party Scripts',
      navLabel: 'Website Privacy & CSP',
      plainSummary:
        'This website sets no cookies, loads no third-party scripts, self-hosts all fonts (zero calls to Google Fonts), and enforces a strict Content-Security-Policy.',
      marginNoteTitle: 'Self-Hosted Static Site',
      marginNoteBody:
        'Zero cookies · Zero third-party scripts · Self-hosted WOFF2 fonts · Strict CSP header.',
      paragraphs: [
        `This read-only documentation website (${config.canonicalUrl}) sets no cookies, loads no third-party scripts, embeds no analytics or advertising trackers, and self-hosts all typography files directly from ${config.domain}—making zero external requests to Google Fonts or third-party CDNs. A strict Content-Security-Policy restricts scripts, styles, fonts, and connections to same-origin resources only.`,
        'The static files are delivered over HTTPS via GitHub Pages (GitHub, Inc.) behind Cloudflare DNS without geographical restrictions or login gates. Standard static-hosting infrastructure may process transient network metadata (such as IP address and request timestamp) strictly to deliver pages securely and defend against automated abuse.',
      ],
    },
    {
      id: 'delete-data',
      number: '09',
      title: 'How to Delete Your Data & Your Rights',
      navLabel: 'Delete Data & Rights',
      plainSummary:
        'Delete everything in one tap inside Profile → Reset All Local Data, or via Android App Storage settings. You also hold full GDPR, CCPA, and India DPDP rights for any email correspondence.',
      marginNoteTitle: 'Instant Control',
      marginNoteBody:
        'Zero server-side copies mean local deletion is immediate and permanent.',
      paragraphs: [
        "Because all financial inputs remain strictly on your device, you hold immediate, self-service control over your data—aligned with India's Digital Personal Data Protection Act (DPDP Act), the EU GDPR, and the California CCPA/CPRA:",
      ],
      bullets: [
        'Inside LoanJB: Open Profile → Reset All Local Data to immediately erase saved loans, prepayment logs, rate overrides, imported bundles, cached AMFI NAVs, and preferences.',
        'Via Android System Settings: Open Settings → Apps → LoanJB → Storage → Clear storage, or uninstall LoanJB to permanently remove the entire sandbox.',
        `Direct Correspondence: Any support or privacy emails you send to ${config.contactEmail} are used solely to answer your inquiry and deleted within 90 days of resolution, or immediately upon your written request.`,
      ],
    },
    {
      id: 'contact',
      number: '10',
      title: 'Developer Contact & Verification',
      navLabel: 'Contact & Support',
      plainSummary: `Reach ${config.ownerName} directly at ${config.contactEmail} or via GitHub Issues on the LoanJB repository. Replies typically arrive within ${config.responseDays}.`,
      marginNoteTitle: 'Open Source Repo',
      marginNoteBody:
        'Inspect source code, backup_rules.xml, and versioned JSON configs directly on GitHub.',
      paragraphs: [
        `If you have questions about this Privacy Policy, Google Play Data Safety declarations, or how LoanJB handles offline storage and encryption, contact the developer directly using the details below or inspect the public repository at ${config.repoUrl}.`,
      ],
    },
  ];
}
