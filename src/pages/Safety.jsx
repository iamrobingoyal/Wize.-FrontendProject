const safetyTips = [
  {
    icon: "🔐",
    title: "Protect Your OTP",
    text: "Never share your OTP, PIN or password with anyone, even if they claim to be from your bank.",
    tone: "gold"
  },
  {
    icon: "🧾",
    title: "Check Before You Pay",
    text: "Always verify the receiver's name and payment details before completing a transaction.",
    tone: "blue"
  },
  {
    icon: "🔎",
    title: "Scan QR Codes Carefully",
    text: "Do not scan unknown QR codes or enter your PIN to receive money.",
    tone: "violet"
  },
  {
    icon: "🔗",
    title: "Avoid Suspicious Links",
    text: "Do not click unknown links or install apps sent by unknown people.",
    tone: "teal"
  }
];

export default function Safety() {
  return (
    <section className="safety-page">

      {/* Hero Section */}
      <div className="safety-hero">
        <p className="eyebrow">
          STAY SAFE ONLINE
        </p>

        <h1>
          Confidence begins
          <br />
          with <span>caution.</span>
        </h1>

        <p className="safety-description">
          Learn simple ways to protect your money, personal information,
          OTPs and digital accounts.
        </p>
      </div>


      {/* Safety Cards */}
      <div className="safety-grid">
        {safetyTips.map((tip) => (
          <article
            className={`safety-card ${tip.tone}`}
            key={tip.title}
          >
            <div className="safety-image">
              {tip.icon}
            </div>

            <h3>{tip.title}</h3>

            <p>{tip.text}</p>
          </article>
        ))}
      </div>


      {/* Bottom Tip */}
      <div className="safety-tip">
        <p className="eyebrow">
          REMEMBER
        </p>

        <h2>
          Pause. Check. Then Pay.
        </h2>

        <p>
          Taking a few seconds to verify information can help you
          avoid digital payment mistakes and scams.
        </p>
      </div>

    </section>
  );
}