export const SAFETY_KNOWLEDGE_BASE = [
  {
    id: 'kb-upi-pin',
    keywords: ['upi', 'pin', 'receive', 'money', 'collect', 'request', 'cashback', 'approve'],
    wikiTopic: 'Unified_Payments_Interface',
    answer:
      'You never need to enter your UPI PIN or approve a collect request to receive money. Your UPI PIN only authorizes money going OUT of your account. If someone sends a request claiming you will receive cashback or a refund by entering your PIN, decline it immediately.',
    recommendedRoute: '/academy/understanding-upi',
    recommendedLabel: 'Open Understanding UPI Module',
  },
  {
    id: 'kb-otp',
    keywords: ['otp', 'password', 'cvv', 'mpin', 'share', 'caller', 'bank officer', 'kyc'],
    wikiTopic: 'One-time_password',
    answer:
      'Never share an OTP, UPI PIN, ATM PIN, or CVV with anyone on a phone call, SMS, or WhatsApp—even if the caller claims to be from your bank or customer support. Real banks never need your OTP to verify KYC or reverse a charge.',
    recommendedRoute: '/academy/pin-otp-safety',
    recommendedLabel: 'Open PIN and OTP Safety Module',
  },
  {
    id: 'kb-qr',
    keywords: ['qr', 'scan', 'refund', 'buyer', 'seller', 'olx', 'marketplace'],
    wikiTopic: 'QR_code',
    answer:
      'Scanning a QR code and entering your PIN always sends money out of your bank account. Never scan a QR code sent by someone who claims they want to pay you or send a refund.',
    recommendedRoute: '/academy/qr-code-safety',
    recommendedLabel: 'Open QR Code Safety Module',
  },
  {
    id: 'kb-phishing',
    keywords: ['link', 'url', 'website', 'sms', 'message', 'suspicious', 'phishing', 'click', 'anydesk'],
    wikiTopic: 'Phishing',
    answer:
      'Do not click links inside unexpected SMS or WhatsApp messages or install screen-sharing apps like AnyDesk or TeamViewer for callers. Open your official bank app directly or test suspicious message text in Wize Shield.',
    recommendedRoute: '/shield',
    recommendedLabel: 'Open Wize Shield',
  },
  {
    id: 'kb-fraud-help',
    keywords: ['fraud', 'scam', 'lost', 'stolen', 'debited', 'report', '1930', 'police', 'cybercrime', 'help'],
    wikiTopic: 'Cybercrime',
    answer:
      'If you suspect unauthorized transactions or shared sensitive details: 1) Call your bank’s official helpline immediately to block your card/UPI, 2) Dial the National Cyber Fraud Helpline 1930, and 3) Report on cybercrime.gov.in while keeping transaction screenshots safe.',
    recommendedRoute: '/help',
    recommendedLabel: 'Go to Wize Emergency Help',
  },
];

export const SAATHI_SUGGESTED_QUESTIONS = [
  'Do I need to enter my UPI PIN to receive money?',
  'Someone asked me to scan a QR code for a refund. Is that safe?',
  'I got an urgent KYC update SMS with a link. What should I do?',
  'What should I do if money was debited without permission?',
];
