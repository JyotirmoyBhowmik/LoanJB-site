export const LOANJB_APP_ICON = '/assets/icon-112.webp';

export type ScreenshotCategory =
  | 'all'
  | 'loans'
  | 'wealth'
  | 'onboarding'
  | 'transparency';

export interface AppScreenshot {
  id: string;
  title: string;
  caption: string;
  category: Exclude<ScreenshotCategory, 'all'>;
  categoryLabel: string;
  src: string;
  width: number;
  height: number;
  highlights: string;
}

export const APP_SCREENSHOTS: AppScreenshot[] = [
  {
    id: 'home-loan-graph',
    title: 'Home Loan Analytics & Sensitivity',
    caption:
      'Visual cost breakdown (Principal vs Interest), balance paydown curve, exact loan-free date, and floating-rate ±1% / ±2% stress testing with one-tap PDF and CSV export.',
    category: 'loans',
    categoryLabel: 'Loans & EMI',
    src: '/assets/screenshots/home-loan-graph.webp',
    width: 540,
    height: 1200,
    highlights: '₹60,060 EMI · 68m tenure · ±2% rate sensitivity',
  },
  {
    id: 'hub-loans',
    title: 'Modular Financial Hub',
    caption:
      'Single offline workspace covering Wealth & Life Planners, 7 Loan & EMI tools (including Bank Staff Loan presets and FOIR eligibility), and Bank Deposits.',
    category: 'wealth',
    categoryLabel: 'Wealth & Tax',
    src: '/assets/screenshots/hub-loans.webp',
    width: 540,
    height: 1200,
    highlights: '20+ Offline Calculators · Zero Login',
  },
  {
    id: 'hub-deposits-mf-tax',
    title: 'Deposits, Mutual Funds & Taxation',
    caption:
      'Fixed Deposit, RD, Small Savings (PPF, SSY, NSC, SCSS), SIP/SWP/XIRR, AMFI Live NAV search, Old vs New Regime Income Tax, HRA, GST, and Advance Tax.',
    category: 'wealth',
    categoryLabel: 'Wealth & Tax',
    src: '/assets/screenshots/hub-deposits-mf-tax.webp',
    width: 540,
    height: 1200,
    highlights: 'FD · PPF · SIP/XIRR · Income Tax & GST',
  },
  {
    id: 'loan-categories',
    title: '9 Indian Loan Categories',
    caption:
      'Dedicated rate presets and rules for Home, Personal, Vehicle, Education, Gold, Loan Against Property, Loan Against Securities/FD/MF, Business/MSME, and Credit Card EMI.',
    category: 'loans',
    categoryLabel: 'Loans & EMI',
    src: '/assets/screenshots/loan-categories.webp',
    width: 540,
    height: 1200,
    highlights: '9 Categories · RBI Benchmark Defaults',
  },
  {
    id: 'advanced-emi',
    title: 'Advanced EMI & Prepayment Controls',
    caption:
      'Configure Step-Down EMI, pro-rata broken-period interest, processing fees, part-prepayments, moratorium period, Asset LTV, Floating Rate Repo timeline, PMAY subsidy, and Balance Transfer.',
    category: 'loans',
    categoryLabel: 'Loans & EMI',
    src: '/assets/screenshots/advanced-emi.webp',
    width: 540,
    height: 1200,
    highlights: 'Step-Down · Repo+2.10% · LTV 74% · PMAY',
  },
  {
    id: 'about-sources',
    title: 'Verified Data Sources & Legal Hub',
    caption:
      'Every benchmark rate, small-savings scheme, and Income-tax Act 2025 slab is loaded from versioned JSON files with explicit verification dates and one-tap inspection.',
    category: 'transparency',
    categoryLabel: 'Transparency',
    src: '/assets/screenshots/about-sources.webp',
    width: 540,
    height: 1200,
    highlights: 'Version 4.0 · Verified Dec 2026 Sources',
  },
  {
    id: 'share-summary',
    title: 'Instant Loan Summary Sharing',
    caption:
      'Generate structured, human-readable text summaries of floating/step-down loan plans to share via Quick Share, Drive, or Messages—all computed locally on-device.',
    category: 'loans',
    categoryLabel: 'Loans & EMI',
    src: '/assets/screenshots/share-summary.webp',
    width: 540,
    height: 1200,
    highlights: 'On-Device Share Sheet · PDF & CSV',
  },
  {
    id: 'onboarding-emi',
    title: 'Onboarding — Know Your EMI',
    caption:
      'Calculate before you commit across Home, Personal, Auto, Education, Business, and Gold loans with upfront prepayment impact.',
    category: 'onboarding',
    categoryLabel: 'Onboarding',
    src: '/assets/screenshots/onboarding-emi.webp',
    width: 540,
    height: 1200,
    highlights: 'Indian Lakh/Crore Formatting',
  },
  {
    id: 'onboarding-ledger',
    title: 'Onboarding — Exact Zero Balance',
    caption:
      'Yearly and monthly amortization ledgers built on deterministic BigDecimal accounting so every schedule closes cleanly to ₹0.00.',
    category: 'onboarding',
    categoryLabel: 'Onboarding',
    src: '/assets/screenshots/onboarding-ledger.webp',
    width: 540,
    height: 1200,
    highlights: 'Paise-Accurate Ledger',
  },
  {
    id: 'onboarding-hub',
    title: 'Onboarding — Indian Financial Hub',
    caption:
      'Compare loan offers, model bank staff subsidized rates, and track savings and goals completely offline.',
    category: 'onboarding',
    categoryLabel: 'Onboarding',
    src: '/assets/screenshots/onboarding-hub.webp',
    width: 540,
    height: 1200,
    highlights: '100% Offline · Bank Staff Presets',
  },
  {
    id: 'onboarding-privacy',
    title: 'Onboarding — Private by Default',
    caption:
      '20+ tools with no login needed. Save loans, track paid EMIs, and export PDF and CSV reports strictly inside your device sandbox.',
    category: 'onboarding',
    categoryLabel: 'Onboarding',
    src: '/assets/screenshots/onboarding-privacy.webp',
    width: 540,
    height: 1200,
    highlights: 'No Login Needed · Export PDF & CSV',
  },
];

export interface CapabilityModule {
  number: string;
  title: string;
  summary: string;
  tools: string[];
  spanWide?: boolean;
}

export const CAPABILITY_MODULES: CapabilityModule[] = [
  {
    number: '01',
    title: 'Comprehensive Loans & EMI Engine',
    summary:
      'Deterministic BigDecimal amortization with exact paise residual absorption closing every schedule at ₹0.00. Built for Indian lending conventions including EBLR/MCLR floating resets, Step-Down EMI, broken-period interest, moratoriums, and PMAY subsidy.',
    tools: [
      'Home, Car, Personal, Education, Gold, LAP, LAS, MSME & Credit Card EMI',
      'Side-by-side 3-offer Loan Comparison & Balance Transfer break-even',
      'Part-Payment Planner (Reduce Tenure vs Reduce EMI) & Floating Rate ±2% Stress Test',
      'Bank Staff Loan subsidized presets & Eligibility / FOIR reverse calculator',
      'My Loans Tracker with Indian Loan Closure Checklist (NOC, Form 35, CIBIL)',
    ],
    spanWide: true,
  },
  {
    number: '02',
    title: 'Deposits & Government Small Savings',
    summary:
      'Compare bank deposits against Post Office and sovereign-backed Indian small-savings schemes with post-tax yield visibility and TDS awareness.',
    tools: [
      'Cumulative, Monthly/Quarterly Payout & Tax-Saver Fixed Deposits',
      'Recurring Deposit (RD) & FD vs RD vs PPF post-tax comparison',
      'PPF (7.1%), Sukanya Samriddhi (8.2%), SCSS (8.2%), NSC (7.7%), KVP (7.5%), POMIS & MSSC',
    ],
  },
  {
    number: '03',
    title: 'Mutual Funds & Offline-Cached AMFI NAV',
    summary:
      'Plan systematic wealth creation and evaluate dated cash flows with optional, read-only AMFI NAV syncing that never transmits personal inputs.',
    tools: [
      'SIP Calculator with annual step-up and inflation adjustment',
      'Lumpsum, SWP longevity, Goal SIP & irregular-date XIRR',
      'Mutual Fund Capital Gains Tax (Equity vs Debt LTCG/STCG)',
      'Optional AMFI NAVAll.txt streaming parser & offline favourites',
    ],
  },
  {
    number: '04',
    title: 'Indian Income Tax, HRA & GST',
    summary:
      'Versioned per-financial-year tax calculations covering the Income-tax Act, 2025 (FY 2026–27) alongside legacy 1961 Act slabs—never hardcoded into formulas.',
    tools: [
      'New vs Old Regime comparison with rebate, marginal relief, surcharge & 4% cess',
      'Standard deduction (₹75,000 New / ₹50,000 Old) & Loan Tax Benefit analysis',
      'HRA Section 10(13A) exemption, GST (CGST/SGST/IGST) & Advance Tax / TDS',
    ],
  },
  {
    number: '05',
    title: 'Retirement, Multi-Goal & Life Planners',
    summary:
      'Model long-horizon retirement corpus shortfalls, sovereign pension schemes, and foundational household budgeting rules in one offline workspace.',
    tools: [
      'Retirement Corpus & Shortfall Planner, NPS, EPF/EPS, APY, PM-SYM & PMVVY',
      'Multi-Goal SIP Planner with inflation modeling',
      '50/30/20 Financial Rules, Emergency Fund & Educational Asset Mix',
      '32+ bundled offline Markdown guides on EMI, CIBIL, prepayments & tax',
    ],
  },
  {
    number: '06',
    title: '4-Tier Transparent Config & Local Encryption',
    summary:
      'Every rate resolves transparently from User Overrides → Verified Remote Cache → Bundled JSON Defaults → Safe Fallback, secured entirely inside your private Android sandbox.',
    tools: [
      'Room SQLite (v5) + Jetpack DataStore local storage—zero backend servers',
      'Android Keystore AES-256-GCM wrapper for App Lock PIN & optional API keys',
      'Password-encrypted .enc backups (PBKDF2-HMAC-SHA256 + AES-256-GCM)',
      'BiometricPrompt App Lock, FLAG_SECURE screenshot blocking & Auto Backup exclusion',
    ],
    spanWide: true,
  },
];

export interface DataSourceRecord {
  authority: string;
  organization: string;
  verifiedAsOf: string;
  configFile: string;
  benchmarks: string;
}

export const VERIFIED_DATA_SOURCES: DataSourceRecord[] = [
  {
    authority: 'RBI Monetary Policy & Retail Lending Directions',
    organization: 'Reserve Bank of India (RBI)',
    verifiedAsOf: 'Dec 2026 MPC · Verified 2026-12-07',
    configFile: 'rates.json (schema v1)',
    benchmarks:
      'Policy Repo Rate (6.00%), SDF (5.75%), MSF (6.25%), CRR (3.00%), EBLR benchmark defaults, RBI KFS reducing-balance norms, and secured loan LTV caps.',
  },
  {
    authority: 'Government Small Savings & Post Office Schemes',
    organization: 'Dept. of Economic Affairs (MoF) & India Post',
    verifiedAsOf: 'Q3 FY 2026–27 (Oct–Dec 2026) · Verified 2026-12-07',
    configFile: 'schemes.json (schema v1)',
    benchmarks:
      'PPF (7.1%), Sukanya Samriddhi (8.2%), SCSS (8.2%), NSC (7.7%), KVP (7.5%, 115m), Post Office MIS/TD/RD, EPF (8.25%), APY, PM-SYM, and PMVVY status.',
  },
  {
    authority: 'Income-tax Act, 2025 & Legacy 1961 Act Slabs, Rebates & TDS',
    organization: 'Central Board of Direct Taxes (CBDT) / Income Tax Dept.',
    verifiedAsOf: 'FY 2026–27 & prior FYs · Verified 2026-12-07',
    configFile: 'taxslabs.json (schema v1)',
    benchmarks:
      'New Regime default (Sec 202 / prev. 115BAC), Sec 156 (prev. 87A) rebate & marginal relief, standard deduction (₹75,000 New / ₹50,000 Old), HRA, GST & TDS rules.',
  },
];

export interface PlayDataSafetyRow {
  category: string;
  collected: string;
  shared: string;
  notes: string;
}

export const PLAY_DATA_SAFETY_SUMMARY = [
  {
    question: 'Does your app collect or share any of the required user data types?',
    answer: 'No',
    detail:
      'LoanJB has zero backend servers, zero user accounts, and zero analytics, crash, or ad SDKs. Every financial input, saved loan, prepayment log, and profile setting remains strictly inside the private on-device Android sandbox (Room SQLite + Jetpack DataStore + Android Keystore AES-256-GCM wrapper).',
  },
  {
    question: 'Is all of the user data collected by your app encrypted in transit?',
    answer: 'N/A (No user data collected)',
    detail:
      'Outbound network traffic is limited to optional, anonymous HTTPS GET requests to public reference endpoints (AMFI NAVAll.txt and public JSON rate configs) only when enabled or refreshed by the user. Zero user parameters, identifiers, or telemetry are transmitted.',
  },
  {
    question: 'Do you provide a way for users to request that their data is deleted?',
    answer: 'Yes (Instant On-Device Wipe)',
    detail:
      'Users can delete individual saved loans or scenarios anytime, reset all rate overrides under Profile → Data & Rates, or erase all local app storage via Profile → Reset All Local Data or Android System Settings.',
  },
];

export const PLAY_DATA_SAFETY_CATEGORIES: PlayDataSafetyRow[] = [
  {
    category: 'Location (Approximate / Precise)',
    collected: 'Not Collected',
    shared: 'Not Shared',
    notes: 'No location permissions declared in AndroidManifest.',
  },
  {
    category: 'Personal Info (Name, Email, Phone, User IDs)',
    collected: 'Not Collected',
    shared: 'Not Shared',
    notes: 'No sign-up, login, or account creation required.',
  },
  {
    category: 'Financial Info (Loans, Income, Tax, Credit)',
    collected: 'Not Collected',
    shared: 'Not Shared',
    notes: 'All EMI calculations, tracked loans, tax simulations, and income figures stay exclusively on-device.',
  },
  {
    category: 'Files and Docs',
    collected: 'Not Collected',
    shared: 'Not Shared',
    notes: 'Encrypted .enc backups and PDF/CSV/Excel exports use Android Storage Access Framework only when triggered by the user.',
  },
  {
    category: 'App Info & Performance (Crash Logs, Diagnostics)',
    collected: 'Not Collected',
    shared: 'Not Shared',
    notes: 'Local GlobalErrorHandler diagnostics are redacted of numbers/PII and never transmitted off-device.',
  },
  {
    category: 'Device or Other IDs (Ad ID, Android ID, IMEI)',
    collected: 'Not Collected',
    shared: 'Not Shared',
    notes: 'Zero advertising SDKs, fingerprinting, or hardware identifiers accessed.',
  },
  {
    category: 'Health, Messages, Photos, Audio, Calendar, Contacts, Activity & Browsing',
    collected: 'Not Collected',
    shared: 'Not Shared',
    notes: 'Never accessed, requested, collected, or shared.',
  },
];

export interface TermsSection {
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export const TERMS_SECTIONS: TermsSection[] = [
  {
    number: '01',
    title: 'Not Financial, Tax, or Investment Advice',
    paragraphs: [
      'LoanJB is an educational calculator and personal planning tool only. It does not provide financial, tax, legal, or investment advice.',
      'The developer of LoanJB is not a SEBI-registered Investment Adviser (RIA), an RBI-regulated bank or NBFC, a loan broker, or a Chartered Accountant. All outputs—including EMI schedules, prepayment comparisons, tax regime comparisons, retirement projections, and illustrative asset-allocation splits—are estimates for planning purposes only. Always verify figures with your lender, bank Key Fact Statement (KFS), or a qualified financial or tax professional before making financial decisions.',
    ],
  },
  {
    number: '02',
    title: 'Accuracy of Rates, Tax Slabs & Third-Party Data',
    paragraphs: [
      'Built-in benchmark rates, government small-savings rates, and income-tax slabs are loaded from versioned JSON configuration files and labeled with their source and verification date (or "Not yet checked" when unverified).',
    ],
    bullets: [
      'Actual bank EMIs, interest accruals, and foreclosure charges may differ due to day-count conventions (Actual/365 vs 30/360), broken-period interest, bank-specific rounding, or regulatory changes.',
      'Mutual fund NAVs and market quotes fetched from public sources (such as AMFI) or optional user-supplied APIs are provided "as is" without warranty of timeliness or completeness. Mutual fund investments are subject to market risks; past performance does not guarantee future returns.',
    ],
  },
  {
    number: '03',
    title: 'User-Imported Data Bundles & Manual Overrides',
    paragraphs: [
      'LoanJB allows you to override rates manually and import local JSON update bundles (including bundles prepared with external tools). You are solely responsible for reviewing the preview screen and confirming that any imported rates or tax slabs match official government or bank notifications before relying on them.',
    ],
  },
  {
    number: '04',
    title: 'Local Data & Encrypted Backups',
    paragraphs: [
      'Because LoanJB has no backend servers or cloud accounts, you are solely responsible for maintaining your own backups and remembering the password used to encrypt exported backup files. Lost backup passwords cannot be recovered by the developer.',
    ],
  },
  {
    number: '05',
    title: 'Limitation of Liability',
    paragraphs: [
      'LoanJB is provided "as is" and "as available", without warranties of any kind, express or implied. To the maximum extent permitted by applicable law, the developer shall not be liable for any financial loss, tax penalty, missed payment, or indirect or consequential damages arising from the use of or reliance on calculations produced by the app.',
    ],
  },
  {
    number: '06',
    title: 'Changes to These Terms',
    paragraphs: [
      'These terms may be updated as features evolve. The updated version will be published inside the LoanJB Android app and at this documentation URL with a revised effective date.',
    ],
  },
];
