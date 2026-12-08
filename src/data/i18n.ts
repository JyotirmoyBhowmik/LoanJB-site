export type Language = 'en' | 'hi';

export interface UiStrings {
  skipToContent: string;
  navOverview: string;
  navScreenshots: string;
  navPrivacy: string;
  navSafetyTerms: string;
  heroTitle: string;
  heroSubtitle: string;
  storeComingSoon: string;
  storeGetApp: string;
  viewGithub: string;
  readPrivacy: string;
  heroDisclaimer: string;
  privacyTitle: string;
  privacyLead: string;
  dataSafetyTitle: string;
  termsTitle: string;
  hindiLegalNote: string;
}

export const UI_STRINGS: Record<Language, UiStrings> = {
  en: {
    skipToContent: 'Skip to main content',
    navOverview: 'Overview',
    navScreenshots: 'Screenshots',
    navPrivacy: 'Privacy Policy',
    navSafetyTerms: 'Safety & Terms',
    heroTitle: 'Know Your EMI, Own Your Plan.',
    heroSubtitle:
      'An offline-first Indian loan amortization, deposit, mutual fund, retirement, and income tax planner built on deterministic BigDecimal accounting—with zero accounts, zero ads, and zero cloud tracking.',
    storeComingSoon: 'Coming soon on Google Play',
    storeGetApp: 'Get it on Google Play',
    viewGithub: 'View Android Source on GitHub',
    readPrivacy: 'Read Privacy Policy',
    heroDisclaimer:
      "Educational planning estimates only · Not a SEBI-registered advisor, RBI-regulated bank/NBFC, or loan provider. Always verify terms with your lender's Key Fact Statement (KFS).",
    privacyTitle: 'Privacy Policy',
    privacyLead:
      'LoanJB is built to work privately and offline on your Android device. This page explains in plain language what data it stores locally, what optional public reference files it can fetch, and what it never collects.',
    dataSafetyTitle: 'Google Play Data Safety',
    termsTitle: 'Terms of Use & Disclaimers',
    hindiLegalNote: '',
  },
  hi: {
    skipToContent: 'मुख्य सामग्री पर जाएँ',
    navOverview: 'परिचय',
    navScreenshots: 'स्क्रीनशॉट',
    navPrivacy: 'गोपनीयता नीति',
    navSafetyTerms: 'डेटा सुरक्षा और शर्तें',
    heroTitle: 'अपनी EMI जानें, अपनी योजना संभालें।',
    heroSubtitle:
      'भारतीय ऋण (EMI), बैंक जमा, म्यूचुअल फंड (SIP), रिटायरमेंट और इनकम टैक्स की सटीक गणना के लिए 100% ऑफ़लाइन एंड्रॉइड ऐप — बिना किसी लॉगिन, विज्ञापन या क्लाउड ट्रैकिंग के।',
    storeComingSoon: 'Google Play पर जल्द आ रहा है',
    storeGetApp: 'Google Play से डाउनलोड करें',
    viewGithub: 'GitHub पर सोर्स कोड देखें',
    readPrivacy: 'गोपनीयता नीति पढ़ें',
    heroDisclaimer:
      'केवल शैक्षिक और व्यक्तिगत योजना के अनुमान के लिए · यह SEBI-पंजीकृत सलाहकार, RBI बैंक/NBFC या ऋण प्रदाता नहीं है। कृपया अपने बैंक के Key Fact Statement (KFS) से जाँच करें।',
    privacyTitle: 'गोपनीयता नीति (Privacy Policy)',
    privacyLead:
      'LoanJB पूरी तरह ऑफ़लाइन और निजी रूप से आपके एंड्रॉइड फ़ोन पर काम करता है। आपका कोई भी वित्तीय डेटा, आय या ऋण विवरण आपके डिवाइस से बाहर नहीं जाता और इस वेबसाइट पर कोई कुकी या तृतीय-पक्ष स्क्रिप्ट नहीं है।',
    dataSafetyTitle: 'Google Play डेटा सुरक्षा (Data Safety)',
    termsTitle: 'उपयोग की शर्तें और अस्वीकरण',
    hindiLegalNote:
      'सारांश हिंदी में उपलब्ध है; नीचे दिए गए औपचारिक कानूनी प्रावधान अंग्रेज़ी में प्रकाशित हैं ताकि Google Play समीक्षा और विधिक स्पष्टता बनी रहे।',
  },
};
