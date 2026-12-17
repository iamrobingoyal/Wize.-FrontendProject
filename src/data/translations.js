export const translations = {
  en: {
    nav: {
      home: 'Home',
      academy: 'Academy',
      shield: 'Shield',
      help: 'Help',
      login: 'Login',
      getStarted: 'Get Started',
      myWize: 'My Wize',
      preferences: 'Preferences',
      logout: 'Logout',
      accessibility: 'Accessibility',
    },
    home: {
      heroEyebrow: 'Digital financial safety companion',
      heroHeading: 'Digital duniya. Ab bina darr ke.',
      heroDescription:
        'Understand digital payments, recognise suspicious messages and make safer decisions with Wize by your side.',
      heroSupporting: 'Samajhna ho ya madad chahiye, Wize hai na.',
      ctaStart: "Get Started — It's Free",
      ctaShield: 'Check a Suspicious Message',
      helpTitle: 'How can we help you today?',
      greetingPrefix: 'Namaste',
      greetingSub: 'Har digital kadam par, hum aapke saath hain.',
    },
    academy: {
      title: 'Wize Academy',
      tagline: 'Seekhiye apni raftaar se.',
      guestNotice: 'Preview all modules freely. Sign in for full lessons, simulations, and saved progress.',
      continueBtn: 'Continue Learning',
      startDemo: 'Try Free Introductory Demo',
    },
    shield: {
      title: 'Wize Shield',
      tagline: 'Pehle samjho, phir bharosa karo.',
      analyseBtn: 'Analyse Message',
      clearBtn: 'Clear Input',
      privacyWarning:
        'Do not paste real OTPs, UPI PINs, bank passwords, or full card/account numbers here.',
    },
    saathi: {
      title: 'Wize Saathi',
      tagline: 'Aap poochiye, hum samjhayenge.',
      placeholder: 'Ask a digital safety question...',
      send: 'Send',
      listen: 'Listen',
      stop: 'Stop speaking',
      clear: 'Clear',
    },
    help: {
      title: 'Wize Help',
      tagline: 'Ghabraiye mat, hum aapke saath hain.',
      helplineLabel: 'Call National Cyber Fraud Helpline 1930',
      portalLabel: 'Open cybercrime.gov.in',
    },
    auth: {
      signupTagline: 'Ek kadam digital suraksha ki taraf.',
      loginTitle: 'Welcome back to Wize',
      signupTitle: 'Create your free Wize account',
    },
    footer: {
      tagline: 'Digital duniya mein, aapke saath.',
      emergencyNote: 'Need urgent fraud help? Call 1930 or visit cybercrime.gov.in immediately.',
      demoNote:
        'Academic demonstration application (25CSE0203). Accounts are stored locally in your browser.',
    },
  },
  hinglish: {
    nav: {
      home: 'Home',
      academy: 'Academy',
      shield: 'Shield',
      help: 'Madad (Help)',
      login: 'Sign In',
      getStarted: 'Shuru Karein',
      myWize: 'Mera Wize',
      preferences: 'Settings',
      logout: 'Logout',
      accessibility: 'Suvidha (Accessibility)',
    },
    home: {
      heroEyebrow: 'Aapka digital suraksha saathi',
      heroHeading: 'Digital duniya. Ab bina darr ke.',
      heroDescription:
        'Digital payments ko aasani se samjhein, suspicious messages pehchanein aur bina ghabrahat ke sahi faisle lein.',
      heroSupporting: 'Samajhna ho ya madad chahiye, Wize hai na.',
      ctaStart: 'Free Account Banayein',
      ctaShield: 'Suspicious Message Check Karein',
      helpTitle: 'Aaj hum aapki kya madad kar sakte hain?',
      greetingPrefix: 'Namaste',
      greetingSub: 'Har digital kadam par, hum aapke saath hain.',
    },
    academy: {
      title: 'Wize Academy',
      tagline: 'Seekhiye apni raftaar se.',
      guestNotice:
        'Saare modules ka preview dekhein. Poore lessons, simulations aur saved progress ke liye sign in karein.',
      continueBtn: 'Jahan Chhoda Tha Wahin Se Shuru Karein',
      startDemo: 'Free Demo Lesson Try Karein',
    },
    shield: {
      title: 'Wize Shield',
      tagline: 'Pehle samjho, phir bharosa karo.',
      analyseBtn: 'Message Check Karein',
      clearBtn: 'Saaf Karein',
      privacyWarning:
        'Kripya apna asli OTP, UPI PIN, bank password ya account number yahan na daalein.',
    },
    saathi: {
      title: 'Wize Saathi',
      tagline: 'Aap poochiye, hum samjhayenge.',
      placeholder: 'Digital safety se juda sawaal poochiye...',
      send: 'Bhejein',
      listen: 'Sunein',
      stop: 'Bolna Rokein',
      clear: 'Clear',
    },
    help: {
      title: 'Wize Help',
      tagline: 'Ghabraiye mat, hum aapke saath hain.',
      helplineLabel: 'National Helpline 1930 par Call Karein',
      portalLabel: 'cybercrime.gov.in Kholein',
    },
    auth: {
      signupTagline: 'Ek kadam digital suraksha ki taraf.',
      loginTitle: 'Wize mein phir se swagat hai',
      signupTitle: 'Apna free Wize account banayein',
    },
    footer: {
      tagline: 'Digital duniya mein, aapke saath.',
      emergencyNote: 'Turant fraud madad ke liye 1930 par call karein ya cybercrime.gov.in dekhein.',
      demoNote:
        'Academic demonstration app (25CSE0203). Accounts sirf aapke browser mein local store hote hain.',
    },
  },
};

export function getTranslation(language, path) {
  const dict = translations[language] || translations.en;
  const fallbackDict = translations.en;

  const lookup = (obj) =>
    path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);

  return lookup(dict) || lookup(fallbackDict) || path;
}
