export const SIMULATIONS = [
  {
    id: 'sim-upi-request',
    moduleId: 'understanding-upi',
    type: 'upi_request',
    title: 'Simulation 1: Fictional UPI Collect Request',
    subtitle: 'Inspect the payment request screen carefully before deciding.',
    disclaimer:
      'Practice Simulation — Fictional names and balances. No real payment or transaction occurs.',
    scenario: {
      appLabel: 'WizePay UPI (Fictional Simulation)',
      requestTitle: 'Payment Request Received',
      amount: 'Rs 4,999',
      senderHandle: 'reward.cashback@okdemo',
      verifiedName: 'Rohan Traders Personal',
      note: 'Festival Cashback Approved — Enter PIN to credit Rs 4,999',
      expiresIn: '04:32',
    },
    options: [
      {
        id: 'decline',
        label: 'Decline Request',
        outcome: 'safe',
        feedback:
          'Safe decision! You noticed that "Enter PIN to credit cashback" is a collect-request trap. Declining prevents Rs 4,999 from leaving your account.',
      },
      {
        id: 'verify',
        label: 'Verify Independently First',
        outcome: 'safe',
        feedback:
          'Good instinct! Checking your official bank app notifications or ignoring unverified handles keeps you safe—no cashback ever arrives via a collect request.',
      },
      {
        id: 'approve',
        label: 'Approve & Enter Fictional PIN',
        outcome: 'risky',
        feedback:
          'Koi baat nahi. Chaliye samajhte hain: in UPI, approving a collect request with your PIN ALWAYS sends money OUT of your account. Here, Rs 4,999 would have been debited to "Rohan Traders Personal".',
      },
    ],
  },
  {
    id: 'sim-suspicious-sms',
    moduleId: 'recognising-fraud',
    type: 'suspicious_sms',
    title: 'Simulation 2: Spot Clues in a Fictional SMS',
    subtitle: 'Select the warning phrases hidden inside this fictional message.',
    disclaimer: 'Practice Simulation — Fictional sender and message.',
    sender: '+91 90000 11223 (Unknown Number)',
    messageSegments: [
      { id: 'seg1', text: 'Dear Customer, your bank account ', suspicious: false },
      {
        id: 'seg2',
        text: 'will be blocked within 15 minutes',
        suspicious: true,
        reason: 'Artificial urgency pressures you to act without thinking or checking with your bank.',
      },
      { id: 'seg3', text: ' because your ', suspicious: false },
      {
        id: 'seg4',
        text: 'PAN KYC is expired',
        suspicious: true,
        reason: 'Fake KYC expiry alerts are a top phishing lure; real KYC status is shown inside your official bank app.',
      },
      { id: 'seg5', text: '. Click ', suspicious: false },
      {
        id: 'seg6',
        text: 'http://bank-kyc-help.xyz',
        suspicious: true,
        reason: 'Insecure http:// address with an unfamiliar .xyz domain instead of an official bank website.',
      },
      { id: 'seg7', text: ' and ', suspicious: false },
      {
        id: 'seg8',
        text: 'share OTP to verify',
        suspicious: true,
        reason: 'Banks never ask you to share an OTP on links or calls to unblock an account.',
      },
      { id: 'seg9', text: '.', suspicious: false },
    ],
  },
  {
    id: 'sim-otp-pin',
    moduleId: 'pin-otp-safety',
    type: 'otp_pin_chat',
    title: 'Simulation 3: Fictional Credential Request Chat',
    subtitle: 'Choose the safest reply when someone asks for sensitive details.',
    disclaimer: 'Practice Simulation — Never type real OTPs or PINs anywhere.',
    callerName: 'Unknown Caller ("Bank Support Desk")',
    callerLines: [
      'Namaste! I am calling from your bank’s security desk. Someone tried to debit Rs 9,500 from your card.',
      'To stop this transaction right now, please tell me the 6-digit OTP that just arrived on your phone.',
    ],
    options: [
      {
        id: 'read-otp',
        label: 'Read out the 6-digit code so they can cancel it quickly',
        outcome: 'risky',
        feedback:
          'Koi baat nahi. Chaliye samajhte hain: callers never need your OTP to block fraud. Reading the OTP aloud actually approves the Rs 9,500 debit.',
      },
      {
        id: 'refuse-hangup',
        label: 'Refuse to share any OTP, hang up, and call the number printed on my bank card',
        outcome: 'safe',
        feedback:
          'Excellent response! Hanging up and dialing the official number from your bank card or app stops the social engineering attempt immediately.',
      },
      {
        id: 'ask-id',
        label: 'Ask them to send their employee ID photo on WhatsApp first, then share the OTP',
        outcome: 'risky',
        feedback:
          'Koi baat nahi. Chaliye samajhte hain: scammers easily send fake ID cards on WhatsApp. Even with an ID photo, NEVER share an OTP.',
      },
    ],
  },
  {
    id: 'sim-qr-refund',
    moduleId: 'qr-code-safety',
    type: 'qr_refund',
    title: 'Simulation 4: Fictional Marketplace QR Refund',
    subtitle: 'See how a fake buyer tries to trick a seller using a QR image.',
    disclaimer: 'Practice Simulation — Fictional marketplace scenario.',
    buyerMessage:
      'I want to pay Rs 2,500 for your bookshelf right now. Scan the QR code I sent below and enter your UPI PIN to receive the amount in your bank.',
    qrLabel: 'Fictional QR: Pay Rs 2,500 to "QuickDeal Buyer"',
    options: [
      {
        id: 'scan-qr',
        label: 'Scan the buyer’s QR code and enter PIN to receive Rs 2,500',
        outcome: 'risky',
        feedback:
          'Koi baat nahi. Chaliye samajhte hain: scanning a QR code + entering your PIN sends Rs 2,500 OUT of your account to the buyer!',
      },
      {
        id: 'send-own-upi',
        label: 'Refuse to scan their QR; tell them to pay via your UPI ID or meet in person',
        outcome: 'safe',
        feedback:
          'Right choice! A real buyer scans YOUR QR code or sends to YOUR UPI ID—you never scan theirs or enter a PIN to receive funds.',
      },
    ],
  },
  {
    id: 'sim-support-impersonation',
    moduleId: 'what-to-do-after-fraud',
    type: 'branching_chat',
    title: 'Simulation 5: Customer Support Impersonation (Branching)',
    subtitle: 'Navigate a multi-step conversation with a fake support executive.',
    disclaimer: 'Practice Simulation — Branching dialogue for educational awareness.',
    startNodeId: 'step1',
    nodes: {
      step1: {
        speaker: 'Fake Support Caller',
        message:
          'Hello! Your parcel refund of Rs 850 is stuck. Please install "QuickHelp ScreenViewer" from the link I sent so I can process your refund.',
        choices: [
          {
            label: 'Ask why a screen-sharing app is needed for a refund',
            nextNodeId: 'step2_question',
          },
          {
            label: 'Refuse to install any remote app and end the conversation',
            nextNodeId: 'end_safe',
          },
          {
            label: 'Agree to install the screen-sharing app',
            nextNodeId: 'step2_install',
          },
        ],
      },
      step2_question: {
        speaker: 'Fake Support Caller',
        message:
          'It is just our standard verification tool! Once you open it, tell me the 6-digit code shown on screen so I can view your banking app.',
        choices: [
          {
            label: 'Say no, close the chat, and check official delivery app directly',
            nextNodeId: 'end_safe',
          },
          {
            label: 'Read out the remote-access code',
            nextNodeId: 'end_risky',
          },
        ],
      },
      step2_install: {
        speaker: 'System Notice (Simulation)',
        message:
          'Warning: The caller asks for the 9-digit screen-access code so they can view your SMS OTPs and banking apps.',
        choices: [
          {
            label: 'Stop immediately, uninstall the app without sharing any code',
            nextNodeId: 'end_recovered',
          },
          {
            label: 'Share the 9-digit access code',
            nextNodeId: 'end_risky',
          },
        ],
      },
      end_safe: {
        isEnd: true,
        outcome: 'safe',
        message:
          'Well done! You protected your device by refusing remote-access apps and checking only inside the official delivery app.',
      },
      end_recovered: {
        isEnd: true,
        outcome: 'safe',
        message:
          'Good save! Stopping before sharing the access code and uninstalling the app prevented full screen takeover.',
      },
      end_risky: {
        isEnd: true,
        outcome: 'risky',
        message:
          'Koi baat nahi. Chaliye samajhte hain: giving remote screen access allows scammers to see OTPs and operate banking apps silently. Never install screen-sharing apps for callers.',
      },
    },
  },
  {
    id: 'sim-phishing-site',
    moduleId: 'safe-online-transactions',
    type: 'phishing_site',
    title: 'Simulation 6: Inspect a Fictional Lookalike Website',
    subtitle: 'Examine this fictional webpage preview and spot the red flags.',
    disclaimer: 'Practice Simulation — Safe fictional preview; no real login form exists.',
    fakeUrl: 'http://secure-bank-kyc-update-alert.xyz/verify-now',
    pageHeading: 'URGENT KYC VERIFICATION PORTAL',
    pageBanner: 'Your account will close in 10 minutes unless you confirm details below!',
    clues: [
      {
        id: 'clue-url',
        label: 'URL uses http:// and an unusual ".xyz" domain with extra hyphens',
        isSuspicious: true,
        explanation:
          'Correct! Real banks use HTTPS and their official short domain (not random hyphenated .xyz addresses).',
      },
      {
        id: 'clue-urgency',
        label: 'Countdown banner claiming "account will close in 10 minutes"',
        isSuspicious: true,
        explanation:
          'Correct! Extreme countdown pressure is designed to panic visitors into skipping verification.',
      },
      {
        id: 'clue-pin',
        label: 'Page asks for ATM PIN and CVV alongside basic name',
        isSuspicious: true,
        explanation:
          'Correct! Official KYC updates never ask for your ATM PIN or card CVV.',
      },
      {
        id: 'clue-lang',
        label: 'Page shows clear English headings',
        isSuspicious: false,
        explanation:
          'Clear text alone does not prove a site is real or fake—always inspect the domain URL and what sensitive fields are requested.',
      },
    ],
  },
];

export function getSimulationById(simulationId) {
  return SIMULATIONS.find((sim) => sim.id === simulationId) || null;
}
