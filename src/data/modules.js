export const ACADEMY_MODULES = [
  {
    id: 'digital-payment-basics',
    order: 1,
    title: 'Digital Payment Basics',
    description:
      'Understand everyday digital payment methods—UPI, debit cards, and net banking—and develop calm verification habits before sending money.',
    category: 'Foundations',
    estimatedMinutes: 8,
    simulationId: 'sim-upi-request',
    goalTags: ['digital-payments', 'family-safety'],
    objectives: [
      'Distinguish between receiving money and authorizing an outgoing payment.',
      'Check receiver details and payment amounts carefully before confirming.',
      'Keep official bank and payment apps updated from verified app stores.',
    ],
    safetySummary: [
      'Always confirm the recipient name displayed inside your app before pressing Pay.',
      'Never feel rushed by a caller or stranger while completing a payment.',
      'Use only official apps downloaded from Google Play or the Apple App Store.',
    ],
    lessons: [
      {
        id: 'dpb-lesson-1',
        title: 'How Digital Transfers Work',
        estimatedMinutes: 4,
        concept:
          'When you pay digitally—via UPI, bank transfer, or card—your bank moves money out of your account only after you actively authorize it with a PIN, password, or OTP. Simply sharing your phone number or bank account number with a trusted payer lets them send money to you without you entering any PIN.',
        example: {
          title: 'At a neighbourhood grocery store',
          story:
            'Ramesh scans the shopkeeper’s counter standee. His phone displays "Meera Kirana Store" and asks him to type Rs 240 and his 4-digit UPI PIN. After checking the name aloud with the shopkeeper, he enters his PIN and sees a green confirmation screen.',
        },
        decision: {
          prompt:
            'A relative says they want to send you Rs 1,000 for train tickets. What do you actually need to do on your phone?',
          options: [
            {
              id: 'a',
              label: 'Wait for the credit SMS or share only your UPI ID / phone number',
              isCorrect: true,
              feedback:
                'Correct! To receive money, you never need to enter a UPI PIN or approve a payment request.',
            },
            {
              id: 'b',
              label: 'Enter your UPI PIN to unlock incoming funds',
              isCorrect: false,
              feedback:
                'Koi baat nahi. Chaliye samajhte hain: entering a UPI PIN always authorizes money going OUT of your account, never coming in.',
            },
            {
              id: 'c',
              label: 'Send Rs 1 first to verify your account is active',
              isCorrect: false,
              feedback:
                'Koi baat nahi. Chaliye samajhte hain: genuine transfers never require you to send Re 1 or any test fee first.',
            },
          ],
        },
        advice: 'To receive money, you do nothing with your PIN. To send money, you verify name + amount + PIN.',
      },
      {
        id: 'dpb-lesson-2',
        title: 'Checking Receipts & Avoiding Rushed Transfers',
        estimatedMinutes: 4,
        concept:
          'Screenshots of "payment sent" can be edited easily. Always verify actual money received in your own bank SMS or your payment app’s Transaction History before handing over goods or sending money back.',
        example: {
          title: 'The "accidental extra transfer" claim',
          story:
            'An unknown caller sends a screenshot showing Rs 15,000 sent to Kavita’s account by mistake and begs her to return it immediately. Kavita opens her actual bank app—her balance has not changed at all.',
        },
        decision: {
          prompt:
            'Someone sends a WhatsApp screenshot claiming they sent Rs 5,000 to you by mistake and asks for an urgent refund. What should you do first?',
          options: [
            {
              id: 'a',
              label: 'Refund Rs 5,000 right away to be polite',
              isCorrect: false,
              feedback:
                'Koi baat nahi. Chaliye samajhte hain: edited screenshots are a common trick. Always check your own bank balance first.',
            },
            {
              id: 'b',
              label: 'Open your own bank or UPI app directly and check your actual transaction history',
              isCorrect: true,
              feedback:
                'Right choice! Never rely on someone else’s screenshot. Verify inside your own official app.',
            },
          ],
        },
        advice: 'Verify credits inside your own bank or UPI app, never from a forwarded screenshot.',
      },
    ],
  },
  {
    id: 'understanding-upi',
    order: 2,
    title: 'Understanding UPI',
    description:
      'Learn how UPI IDs work, the difference between Pay and Collect requests, and how to read every screen before authorizing a transfer.',
    category: 'UPI Safety',
    estimatedMinutes: 10,
    simulationId: 'sim-upi-request',
    goalTags: ['upi-safety', 'digital-payments'],
    objectives: [
      'Read a UPI ID (name@bankhandle) and verified merchant name accurately.',
      'Understand why "Collect / Request Money" prompts ask you to pay, not receive.',
      'Cancel unknown collect requests safely.',
    ],
    safetySummary: [
      'A UPI Collect Request always deducts money from your account if approved.',
      'Check the payee handle and verified name before typing your UPI PIN.',
      'Decline any collect request from an unfamiliar person or disguised prize handle.',
    ],
    lessons: [
      {
        id: 'upi-lesson-1',
        title: 'UPI IDs and Verified Names',
        estimatedMinutes: 5,
        concept:
          'A UPI ID looks like an email address, such as "anita.verma@okbank". Before money moves, your app fetches the registered bank account holder’s name. Never trust the display text inside a chat—trust only the verified banking name shown on the payment screen.',
        example: {
          title: 'Lookalike display names',
          story:
            'A message claims to be from "City Electricity Board", but when Vikram checks the UPI request on his phone, the verified banking name reads "Raju Electronics Personal". He declines immediately.',
        },
        decision: {
          prompt:
            'You expect to pay "Sunshine Pharmacy", but your UPI app shows the verified recipient name "Mohan Kumar Personal". What is the safest step?',
          options: [
            {
              id: 'a',
              label: 'Pause and confirm directly with the pharmacy before paying',
              isCorrect: true,
              feedback:
                'Smart move! Many shops use an owner’s personal name, or it could be a tampered QR sticker—always confirm aloud or by official call.',
            },
            {
              id: 'b',
              label: 'Enter your PIN anyway because the amount looks right',
              isCorrect: false,
              feedback:
                'Koi baat nahi. Chaliye samajhte hain: always confirm mismatched recipient names before entering your PIN.',
            },
          ],
        },
        advice: 'Always match the verified banking name on your UPI screen with the person or business you intend to pay.',
      },
      {
        id: 'upi-lesson-2',
        title: 'Pay vs. Collect Requests',
        estimatedMinutes: 5,
        concept:
          'In UPI, someone can send you a "Collect Request" asking you to pay them. Scammers disguise collect requests with notes like "Cashback Credited — Enter PIN to claim". Approving a collect request ALWAYS sends money out of your bank account.',
        example: {
          title: 'The cashback notification',
          story:
            'Neha receives a notification saying "Approve Rs 1,999 to claim festival cashback". Notice the button says "Pay" and asks for her UPI PIN. She taps "Decline" instead.',
        },
        decision: {
          prompt:
            'A pop-up inside your UPI app says "Approve request from RewardDesk to receive Rs 2,500". What happens if you tap Pay and enter your PIN?',
          options: [
            {
              id: 'a',
              label: 'Rs 2,500 will be deducted FROM your bank account',
              isCorrect: true,
              feedback:
                'Exactly right! Entering your UPI PIN on a collect request always sends money out of your account.',
            },
            {
              id: 'b',
              label: 'Rs 2,500 will be added TO your bank account',
              isCorrect: false,
              feedback:
                'Koi baat nahi. Chaliye samajhte hain: receiving money never requires approving a request or typing your PIN.',
            },
          ],
        },
        advice: 'Decline unexpected collect requests—no reward or refund ever requires your UPI PIN.',
      },
    ],
  },
  {
    id: 'pin-otp-safety',
    order: 3,
    title: 'PIN and OTP Safety',
    description:
      'Protect your OTPs, UPI PINs, ATM PINs, and CVV numbers from social engineering calls and helpful-sounding strangers.',
    category: 'Credentials',
    estimatedMinutes: 8,
    simulationId: 'sim-otp-pin',
    goalTags: ['upi-safety', 'family-safety'],
    objectives: [
      'Identify which banking numbers must remain strictly private.',
      'Recognize social engineering excuses used to extract OTPs.',
      'Set strong, non-obvious PINs that are never shared with callers.',
    ],
    safetySummary: [
      'Never share OTP, UPI PIN, ATM PIN, CVV, or net-banking passwords.',
      'No genuine bank officer, courier agent, or government staff needs your OTP to block fraud or deliver a parcel.',
      'Read the full SMS text attached to an OTP before assuming what it is for.',
    ],
    lessons: [
      {
        id: 'pos-lesson-1',
        title: 'Why OTPs Exist',
        estimatedMinutes: 4,
        concept:
          'An OTP (One-Time Password) is a temporary digital signature confirming that YOU approve a specific action—such as debiting money, changing your password, or adding a new device. Anyone who gets your OTP can authorize that action.',
        example: {
          title: 'The "card cancellation" call',
          story:
            'A caller claims a credit card annual fee is about to be deducted and says, "Tell me the 6-digit cancellation code sent to your SMS." When Suman reads the full SMS carefully, it actually says: "OTP for Rs 14,500 online purchase".',
        },
        decision: {
          prompt:
            'A caller says they are from your bank’s fraud team and need your OTP to "reverse a suspicious charge". What should you do?',
          options: [
            {
              id: 'a',
              label: 'Hang up immediately and call the official number printed on the back of your bank card',
              isCorrect: true,
              feedback:
                'Spot on! Real bank fraud teams can block cards without asking for your OTP or PIN.',
            },
            {
              id: 'b',
              label: 'Read out the OTP because they sounded polite and urgent',
              isCorrect: false,
              feedback:
                'Koi baat nahi. Chaliye samajhte hain: scammers often sound polite or urgent specifically to get your OTP.',
            },
          ],
        },
        advice: 'Always read what an OTP SMS says it is authorizing, and never read it out to callers.',
      },
      {
        id: 'pos-lesson-2',
        title: 'Safe PIN Habits for the Family',
        estimatedMinutes: 4,
        concept:
          'Avoid using birth years, phone digits, or "1234" as your UPI or ATM PIN. Never write PINs inside phone notes or share screenshots of banking SMS messages.',
        example: {
          title: 'Helping elderly parents stay protected',
          story:
            'Arjun helps his grandfather set a memorable yet non-date 6-digit UPI PIN and sticks a note near the landline: "Bank never asks for PIN or OTP."',
        },
        decision: {
          prompt:
            'Which PIN habit gives the strongest everyday protection?',
          options: [
            {
              id: 'a',
              label: 'Using your birth year so it is easy to remember',
              isCorrect: false,
              feedback:
                'Koi baat nahi. Chaliye samajhte hain: birth years and phone digits are easy for others to guess.',
            },
            {
              id: 'b',
              label: 'Using a unique PIN not linked to dates, and never sharing it on calls or WhatsApp',
              isCorrect: true,
              feedback:
                'Great habit! Unique PINs kept strictly private protect your account even if your phone is misplaced.',
            },
          ],
        },
        advice: 'Keep UPI and ATM PINs unique, memorized, and private from callers and chat apps.',
      },
    ],
  },
  {
    id: 'qr-code-safety',
    order: 4,
    title: 'QR Code Safety',
    description:
      'Learn how QR codes work for payments and why fake buyers and refund scammers ask you to scan a QR code.',
    category: 'UPI Safety',
    estimatedMinutes: 8,
    simulationId: 'sim-qr-refund',
    goalTags: ['upi-safety', 'suspicious-messages'],
    objectives: [
      'Understand the one-way rule: scanning a QR code sends money, never receives it.',
      'Spot marketplace and second-hand selling QR scams.',
      'Verify physical QR stickers at shops.',
    ],
    safetySummary: [
      'You NEVER need to scan a QR code or enter a PIN to receive money.',
      'If a buyer insists on sending money via a QR code scan, stop the conversation.',
      'When paying at a shop, verify the name shown after scanning the QR standee.',
    ],
    lessons: [
      {
        id: 'qr-lesson-1',
        title: 'The Golden Rule of QR Codes',
        estimatedMinutes: 4,
        concept:
          'A payment QR code simply contains the receiver’s UPI ID. When YOU scan someone else’s QR code, your phone prepares to PAY them. You never scan a QR code to receive money into your bank account.',
        example: {
          title: 'Selling an old study desk online',
          story:
            'Pooja lists a study desk on a local classifieds site. A buyer agrees immediately without bargaining and sends a QR image on WhatsApp saying, "Scan this and enter your PIN to receive Rs 3,000 advance." Pooja recognizes the scam and declines.',
        },
        decision: {
          prompt:
            'A stranger buying your bicycle says "Scan my QR code so I can transfer the token amount to you." What will happen if you scan it and enter your PIN?',
          options: [
            {
              id: 'a',
              label: 'Money will be deducted from your account and sent to the stranger',
              isCorrect: true,
              feedback:
                'Correct! Scanning a QR code + entering your PIN only ever sends money outward.',
            },
            {
              id: 'b',
              label: 'The token amount will be credited to your account',
              isCorrect: false,
              feedback:
                'Koi baat nahi. Chaliye samajhte hain: a buyer should scan YOUR QR or use your UPI ID—you never scan theirs to get paid.',
            },
          ],
        },
        advice: 'Never scan a QR code sent by someone who claims they are paying you.',
      },
    ],
  },
  {
    id: 'recognising-fraud',
    order: 5,
    title: 'Recognising Online Fraud',
    description:
      'Spot common psychological traps—urgency, fear, fake prizes, and authority impersonation—across SMS, WhatsApp, and phone calls.',
    category: 'Fraud Awareness',
    estimatedMinutes: 10,
    simulationId: 'sim-suspicious-sms',
    goalTags: ['fraud-recognition', 'suspicious-messages'],
    objectives: [
      'Spot artificial urgency ("10 minutes left", "electricity disconnected tonight").',
      'Recognize authority impersonation ("digital arrest", fake customs, fake bank officers).',
      'Pause and verify before responding to emotional or urgent messages.',
    ],
    safetySummary: [
      'Scammers create panic or excitement so you skip checking facts.',
      'No police, court, or RBI officer conducts "digital arrest" over video call or demands transfer for verification.',
      'Verify utility bills, deliveries, and bank alerts only inside official apps.',
    ],
    lessons: [
      {
        id: 'rf-lesson-1',
        title: 'Panic, Urgency & Impersonation Traps',
        estimatedMinutes: 5,
        concept:
          'Most scams rely on urgency or fear: "Your electricity will be cut at 9 PM", "Your parcel has illegal items", or "Your bank account is suspended". Real organizations give formal notices and never demand instant UPI transfers to "clear your name".',
        example: {
          title: 'The late-evening electricity SMS',
          story:
            'At 8:30 PM, Deepak receives an SMS from a personal mobile number: "Your power will be disconnected tonight. Call 98XXXX immediately." Instead of calling that number, he checks his official state electricity app—his bill was already paid.',
        },
        decision: {
          prompt:
            'A video caller wearing a uniform says a parcel in your name was seized by customs and asks you to stay on camera and transfer Rs 25,000 for "verification". What is this?',
          options: [
            {
              id: 'a',
              label: 'A "digital arrest" impersonation scam—disconnect and report it',
              isCorrect: true,
              feedback:
                'Correct! Genuine law enforcement never demands money or conducts "digital arrest" over video calls.',
            },
            {
              id: 'b',
              label: 'An official legal check that requires instant payment',
              isCorrect: false,
              feedback:
                'Koi baat nahi. Chaliye samajhte hain: this is a well-known impersonation scam. Hang up and verify with family or call 1930.',
            },
          ],
        },
        advice: 'Whenever a stranger uses panic, secrecy, or threats, disconnect and verify calmly.',
      },
      {
        id: 'rf-lesson-2',
        title: 'Unrealistic Rewards & Part-Time Job Lures',
        estimatedMinutes: 5,
        concept:
          'Messages promising Rs 5,000 daily for liking videos, or "Congratulations you won a prize", often pay a tiny initial sum to earn trust and then demand larger "recharge" or "task" deposits.',
        example: {
          title: 'The prepaid task trap',
          story:
            'Meena is added to a messaging group offering easy daily pay for rating hotels. When they ask her to deposit Rs 2,000 to unlock a "VIP task", she leaves and blocks the group.',
        },
        decision: {
          prompt:
            'An unknown number offers Rs 3,000 per day for simple phone clicks, provided you deposit Rs 1,000 first for account activation. How should you respond?',
          options: [
            {
              id: 'a',
              label: 'Ignore and block—legitimate jobs never require upfront deposits',
              isCorrect: true,
              feedback:
                'Right decision! Upfront "activation" or "task" deposits are a hallmark of task scams.',
            },
            {
              id: 'b',
              label: 'Pay Rs 1,000 once to test if it works',
              isCorrect: false,
              feedback:
                'Koi baat nahi. Chaliye samajhte hain: task scammers escalate deposit demands until the victim loses larger savings.',
            },
          ],
        },
        advice: 'Never pay upfront fees to claim a prize or start a job.',
      },
    ],
  },
  {
    id: 'safe-online-transactions',
    order: 6,
    title: 'Safe Online Transactions',
    description:
      'Learn how to spot lookalike phishing links, fake KYC forms, and unsafe screen-sharing requests before entering any details.',
    category: 'Online Safety',
    estimatedMinutes: 9,
    simulationId: 'sim-phishing-site',
    goalTags: ['fraud-recognition', 'digital-payments'],
    objectives: [
      'Inspect domain names and shortened URLs carefully.',
      'Avoid downloading unknown .apk files or remote-access apps.',
      'Use official bookmarks or verified mobile apps instead of SMS links.',
    ],
    safetySummary: [
      'Check the exact website domain before entering personal details.',
      'Never install screen-sharing apps like AnyDesk or TeamViewer for unknown callers.',
      'Use official apps or type known URLs manually instead of tapping SMS links.',
    ],
    lessons: [
      {
        id: 'sot-lesson-1',
        title: 'Inspecting Links & Lookalike Websites',
        estimatedMinutes: 5,
        concept:
          'Phishing websites imitate banks, courier companies, or government portals using subtle misspellings or extra words like "bankname-kyc-update.xyz" or shortened links (bit.ly).',
        example: {
          title: 'Spotting the fake domain',
          story:
            'An SMS says "Update KYC at http://mybank-verify-login.xyz". Notice it uses http:// instead of the bank’s real domain and comes from an ordinary 10-digit mobile number.',
        },
        decision: {
          prompt:
            'You receive a shortened link promising a toll refund or courier address update. What is the safest habit?',
          options: [
            {
              id: 'a',
              label: 'Open the courier or bank’s official app or website directly instead of clicking the link',
              isCorrect: true,
              feedback:
                'Excellent! Going directly to the official app or website completely bypasses phishing links.',
            },
            {
              id: 'b',
              label: 'Open the link quickly to see if the page looks real',
              isCorrect: false,
              feedback:
                'Koi baat nahi. Chaliye samajhte hain: phishing pages copy real logos very convincingly, so checking directly in the official app is much safer.',
            },
          ],
        },
        advice: 'Never log into banking or payment pages from a link inside an unexpected SMS.',
      },
    ],
  },
  {
    id: 'what-to-do-after-fraud',
    order: 7,
    title: 'What to Do After Fraud',
    description:
      'Know the exact calm, immediate steps to take if you or a family member share details or notice an unauthorized transaction.',
    category: 'Emergency Response',
    estimatedMinutes: 8,
    simulationId: 'sim-support-impersonation',
    goalTags: ['family-safety', 'fraud-recognition'],
    objectives: [
      'Act quickly to freeze accounts or block compromised cards through official channels.',
      'Report financial cyber fraud on helpline 1930 and cybercrime.gov.in.',
      'Preserve screenshots, transaction IDs, and phone numbers safely.',
    ],
    safetySummary: [
      'Call your bank immediately using the official helpline to freeze cards or UPI access.',
      'Report promptly via National Cyber Fraud Helpline 1930 or cybercrime.gov.in.',
      'Save transaction reference numbers and stop further contact with the scammer.',
    ],
    lessons: [
      {
        id: 'wtd-lesson-1',
        title: 'First 30 Minutes After an Incident',
        estimatedMinutes: 4,
        concept:
          'Fast reporting improves the chance of blocking stolen funds before they are withdrawn. Stay calm, contact your bank’s official fraud helpline to lock your account or card, and file an official report at 1930 or cybercrime.gov.in.',
        example: {
          title: 'Reporting promptly without panic',
          story:
            'After noticing an unauthorized Rs 8,000 debit, Farhan immediately blocks his card inside his banking app, calls 1930 with his UPI transaction ID, and uploads the details to cybercrime.gov.in.',
        },
        decision: {
          prompt:
            'If someone discovers an unauthorized UPI transfer, which action should they take first?',
          options: [
            {
              id: 'a',
              label: 'Contact their bank officially to freeze/block, then call 1930 and report at cybercrime.gov.in',
              isCorrect: true,
              feedback:
                'Correct! Official bank action plus immediate 1930 / cybercrime.gov.in reporting are the proper steps.',
            },
            {
              id: 'b',
              label: 'Search social media for "money recovery agents" who ask for a fee',
              isCorrect: false,
              feedback:
                'Koi baat nahi. Chaliye samajhte hain: "recovery agents" online are secondary scams. Only use your bank, 1930, and cybercrime.gov.in.',
            },
          ],
        },
        advice: 'Use only official bank channels, 1930, and cybercrime.gov.in—never pay "recovery agents".',
      },
    ],
  },
];

export const INTRO_DEMO_LESSON = {
  id: 'intro-demo',
  title: '5-Minute Intro: Receiving vs. Sending Money',
  subtitle: 'Try a complete Wize Academy activity without signing in.',
  concept:
    'In digital payments, there is one golden rule: you NEVER need to enter your UPI PIN, OTP, or scan a QR code to RECEIVE money. Your PIN is strictly a lock that approves money leaving your account.',
  example: {
    sender: 'Unknown Buyer',
    message:
      '"I sent Rs 2,000 to you. Just tap Approve and enter your UPI PIN on the request popup to accept the money into your bank."',
  },
  choices: [
    {
      id: 'decline',
      label: 'Decline the request and explain you do not need a PIN to receive money',
      isCorrect: true,
      feedback:
        'Well done! Approving a request with your PIN sends money out of your account. Declining keeps your money safe.',
    },
    {
      id: 'approve',
      label: 'Tap Approve and enter your UPI PIN to receive Rs 2,000',
      isCorrect: false,
      feedback:
        'Koi baat nahi. Chaliye samajhte hain: tapping Approve and entering a PIN actually deducts Rs 2,000 from your account instead of crediting it.',
    },
  ],
  takeaway: 'PIN = Paying Out. Receiving money requires zero PIN entry.',
};
