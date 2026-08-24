export const scenarios = [
  {
    id: "scam-1",
    title: "The Refund QR Code",
    type: "QR Code",
    scenarioText: "You receive an SMS saying you won a ₹1,000 cashback reward from your payment app. The message contains a QR code and says: 'Scan this QR code and enter your UPI PIN to claim your refund directly into your bank account.'",
    isRisky: true,
    explanation: "This is a scam. You NEVER need to scan a QR code or enter your UPI PIN to receive money. Entering your PIN always sends money out of your account."
  },
  {
    id: "scam-2",
    title: "Urgent KYC Verification Link",
    type: "Phishing Link",
    scenarioText: "You get a text message: 'Dear customer, your bank account will be blocked today due to pending KYC verification. Please click here to verify immediately: http://verify-mybank-kyc.net/update'.",
    isRisky: true,
    explanation: "Banks will never send account blocking warnings via suspicious, non-secure HTTP links. Official bank communication will always come from registered short-codes and use their official secure domain."
  },
  {
    id: "scam-3",
    title: "Incorrect Beneficiary Check",
    type: "UPI Transfer",
    scenarioText: "You are sending ₹5,000 to a new seller. You type their UPI ID, and the app shows a warning: 'Recipient name: Rajesh Traders (Unverified)'. You decide to double-check with the seller before entering your PIN.",
    isRisky: false,
    explanation: "This is a safe practice. Always pause and verify the recipient's identity when your payment app displays warnings or when the name doesn't match what you expect."
  },
  {
    id: "scam-4",
    title: "The OTP Verification Call",
    type: "Phone Call",
    scenarioText: "An agent claiming to be from your credit card security department calls saying they blocked a fraudulent transaction of ₹12,000. They ask you to read back the 6-digit verification code sent to your phone to confirm your identity.",
    isRisky: true,
    explanation: "This is a phishing scam. Banks will never ask you to read or share an OTP over the phone. OTPs are private keys that authenticate actions."
  },
  {
    id: "scam-5",
    title: "Official App Store Download",
    type: "App Download",
    scenarioText: "Your mobile banking app requests an update. You open the official Google Play Store or Apple App Store, search for your bank's official app, and click 'Update'.",
    isRisky: false,
    explanation: "This is a safe practice. Never download updates or apps from shared links, email attachments, or third-party web sites. Only use official app stores."
  }
];

export default scenarios;
