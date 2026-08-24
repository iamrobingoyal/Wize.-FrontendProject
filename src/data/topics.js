export const topics = [
  {
    id: "upi-payments",
    number: "01",
    title: "UPI Payments",
    short: "Learn how to pay securely",
    shortDescription: "Learn how UPI works and how to make digital payments safely.",
    description: "UPI lets you send and receive money directly between bank accounts using a UPI ID or approved payment app.",
    points: [
      "Use a trusted UPI app and keep your app updated.",
      "Check the receiver name before approving a payment.",
      "Never share your UPI PIN with anyone.",
      "You enter your UPI PIN to send money, not to receive it."
    ],
    example: "Before sending money to a friend, verify the name shown on the payment screen and then confirm the amount."
  },
  {
    id: "digital-wallets",
    number: "02",
    title: "Digital Wallets",
    short: "Understand mobile wallet basics",
    shortDescription: "Understand how digital wallets help you store and manage payment methods.",
    description: "Digital wallets make it easier to manage payment methods and complete transactions through a trusted app or service.",
    points: [
      "Use a strong screen lock and app lock where available.",
      "Download wallet apps only from official app stores.",
      "Review payment notifications and transaction history.",
      "Log out of shared devices after using financial services."
    ],
    example: "If you notice a payment you do not recognise, check your transaction history and contact the official support channel."
  },
  {
    id: "otp-pin-safety",
    number: "03",
    title: "OTP & PIN Safety",
    short: "Keep your secret codes private",
    shortDescription: "Learn how to protect your OTP, PIN and other important payment information.",
    description: "OTPs and PINs are private security codes. They should never be shared with another person or entered through an untrusted link.",
    points: [
      "Never share an OTP, PIN, password or CVV.",
      "A bank employee should not ask for your secret code.",
      "Do not read an OTP aloud to someone claiming to help you.",
      "If a message creates urgency, pause and verify it first."
    ],
    example: "A caller says your account will be blocked unless you share an OTP. End the call and contact your bank using its official channel."
  },
  {
    id: "qr-payments",
    number: "04",
    title: "QR Payments",
    short: "Scan carefully before you pay",
    shortDescription: "Learn how QR payments work and how to scan codes safely.",
    description: "QR codes can open payment requests and other actions. Always check what the code is asking you to approve before continuing.",
    points: [
      "Scan QR codes only from trusted sources.",
      "Verify the receiver and amount before entering your PIN.",
      "Do not enter a PIN to receive money.",
      "Avoid unknown QR codes sent through suspicious messages."
    ],
    example: "A stranger sends you a QR code and says scanning it will receive money. Stop and verify, because a QR request can ask you to make a payment instead."
  }
];

export default topics;
