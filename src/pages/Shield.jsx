import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { analyzeMessage } from "../utils/analyzeMessage";
import { riskResultCleared, riskResultRecorded } from "../state/progressStore.js";
import PageHeader from "../components/PageHeader";
import NextSteps from "../components/NextSteps";
import JourneyStrip from "../components/JourneyStrip";
import Icon from "../components/Icon";

const samples = [
  { label: "Suspicious refund", text: "URGENT: scan this QR and enter your UPI PIN to receive your refund today: http://refund-help.xyz" },
  { label: "KYC threat", text: "Your KYC has expired. Update KYC immediately using this link or your bank account will be blocked: http://verify-help.xyz" },
  { label: "Task job", text: "Earn money from a part-time task job. Recharge your wallet with a deposit to unlock your commission." },
  { label: "Hinglish request", text: "Refund ke liye QR scan karo aur apna UPI PIN turant batao." },
  { label: "Ordinary update", text: "Your electricity bill is ready in the provider app. You can review it whenever convenient." },
  { label: "Ambiguous request", text: "Customer care says my account may be blocked. I should call the official number on my card to check." }
];

export default function Shield() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const result = useSelector((state) => state.riskChecker.latest);

  const analyze = (event) => {
    event.preventDefault();
    if (!message.trim()) {
      setError("Paste a message to check.");
      return;
    }
    setError("");
    const analysis = analyzeMessage(message.trim());
    dispatch(riskResultRecorded({
      level: analysis.level,
      score: analysis.score,
      matches: analysis.matches,
      recommendation: analysis.recommendation
    }));
  };

  const clear = () => {
    setMessage("");
    setError("");
    dispatch(riskResultCleared());
  };

  const levelClass = result ? result.level.toLowerCase() : "";

  return (
    <main className="container page">
      <JourneyStrip current="check" />
      <PageHeader
        title="Check a message"
        lede="This is step one of Wize: inspect something you received. Next, learn the pattern or practise the safer reply. This rule-based check runs on your device; message text is not uploaded or saved. It is not AI and cannot verify whether a message is a scam."
      />

      <div className="shield-layout">
        <form className="panel shield-form" onSubmit={analyze}>
          <label htmlFor="message">Message or payment instruction</label>
          <textarea
            id="message"
            maxLength={3000}
            value={message}
            onChange={(event) => { setMessage(event.target.value); setError(""); dispatch(riskResultCleared()); }}
            placeholder="Paste the message here. Remove any personal details first."
            aria-describedby="message-help message-error"
          />
          <div className="field-meta" id="message-help">
            <span>Leave out account numbers and private details.</span>
            <span>{message.length}/3000</span>
          </div>
          {error && <p className="field-error" id="message-error" role="alert">{error}</p>}
          <div className="btn-row">
            <button className="btn btn-primary">Check message</button>
            <button type="button" className="btn btn-secondary" onClick={clear}>Clear</button>
          </div>
          <div className="sample-row">
            <span>Try a sample</span>
            {samples.map((sample) => (
              <button
                type="button"
                key={sample.label}
                className="chip"
                onClick={() => { setMessage(sample.text); dispatch(riskResultCleared()); setError(""); }}
              >
                {sample.label}
              </button>
            ))}
          </div>
        </form>

        <section className="panel result-panel" aria-live="polite">
          {result ? (
            <>
              <div className="result-top">
                <span className={`tag tag-${levelClass === "high" ? "risk" : levelClass === "moderate" ? "warn" : "neutral"}`}>
                  {result.level} signals
                </span>
                <span className="result-score">Score {result.score} of 10</span>
              </div>
              <p className="result-advice">{result.recommendation}</p>
              {result.matches.length ? (
                <ul className="signal-list">
                  {result.matches.map((match) => (
                    <li key={match.id}>
                      <strong>{match.label}</strong>
                      <p>{match.why}</p>
                      <code>“{match.evidence}”</code>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted">No configured patterns matched this text.</p>
              )}
              <p className="fineprint">
                Each matched sign adds 1 to 4 points. Low is 0 to 2, Moderate 3 to 5, High 6 and above.
                This is educational guidance, not a verified fraud verdict.
              </p>
            </>
          ) : (
            <div className="result-empty">
              <Icon name="shield" size={32} />
              <h2>Your result appears here</h2>
              <p>
                Wize looks for urgency, requests for secret codes, unfamiliar links, remote access and
                other common warning signs.
              </p>
            </div>
          )}
        </section>
      </div>

      <p className="disclaimer">
        These rules cover selected English, Hindi and Hinglish phrases only. No warning signs does not mean a message is safe. Never share an OTP, PIN or password with anyone.
      </p>

      <NextSteps
        items={[
          { to: "/practice", icon: "practice", title: "Practice a similar situation", text: "Try a mission and see how you would respond." },
          { to: "/threats", icon: "patterns", title: "Read about the pattern", text: "See how this kind of scam usually works." },
          { to: "/recovery", icon: "help", title: "Already acted on it?", text: "Get a checklist and official contacts.", tone: "urgent" },
        ]}
      />
    </main>
  );
}
