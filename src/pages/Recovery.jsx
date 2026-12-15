import { useMemo, useState } from "react";
import { useProgress } from "../state/progress.jsx";
import { recoveryCheckToggled } from "../state/progressStore.js";
import PageHeader from "../components/PageHeader";
import NextSteps from "../components/NextSteps";
import Icon from "../components/Icon";

const incidents = {
  "Debited but not received": { intro:"Check the transaction status in your payment app and the recipient’s confirmed account. Avoid paying again until you understand the status.", actions:["Save the transaction reference and time from your app","Check transaction status with your payment provider","Contact the provider through its official support channel"], evidence:"Keep the transaction reference, date and time, amount, and support complaint reference. Do not post them publicly." },
  "Pending or failed transaction": { intro:"A pending or failed status can take time to update. Check the status with your payment provider before retrying.", actions:["Refresh status in the official app","Check whether the amount was debited","Contact official provider support if the status remains unclear"], evidence:"Keep the app status, reference number, and support correspondence." },
  "Payment sent to the wrong recipient": { intro:"Contact your payment provider promptly and explain the error. A completed transfer may not be reversible automatically.", actions:["Save the transaction details in your app","Report the mistaken transfer to your provider promptly","Keep the provider complaint reference"], evidence:"Keep the reference, time, and provider response. Do not share credentials with anyone offering recovery." },
  "Unauthorized debit": { intro:"If you did not authorize a debit, contact your bank or payment provider immediately using a trusted official channel. Secure access to your account.", actions:["Contact bank/provider fraud support immediately","Use official account controls to block or secure access if available","Report the incident through the official cybercrime portal or helpline"], evidence:"Preserve transaction references, alerts, dates, and complaint references. Never share OTPs or PINs." },
  "Suspected fraud": { intro:"Stop communicating with the suspected sender. If money may have moved, contact your bank immediately and report the incident promptly.", actions:["Stop further payments and do not share secrets","Call 1930 promptly if a financial cyber-fraud is suspected","Submit a report at the National Cyber Crime Reporting Portal","Contact your bank through the official app or known number"], evidence:"Preserve messages, sender details, transaction references, and complaint IDs. Avoid deleting original evidence." },
  "Suspicious payment-approval request": { intro:"Do not approve a request you did not initiate. A payment approval or PIN usually authorizes money leaving your account.", actions:["Decline the unexpected request","Check activity in your trusted payment app","If already approved, contact your provider immediately"], evidence:"Keep the request details and any transaction reference. Do not share a PIN or OTP." }
};
export default function Recovery() {
  const [incident, setIncident] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { dispatch, state } = useProgress();
  const current = incidents[incident];
  const key = useMemo(() => incident.toLowerCase().replaceAll(" ", "-"), [incident]);

  const toggle = (index) => {
    dispatch(recoveryCheckToggled(`recovery-${key}-${index}`));
  };
  const reset = () => { setIncident(""); setSubmitted(false); };

  return (
    <main className="container page">
      <PageHeader
        title="Recovery guidance"
        lede="Emergency lane — open without an account. Choose what happened and get practical first steps. Wize cannot see, stop or reverse any payment."
      />

      <section className="urgent-note" aria-label="Emergency contacts">
        <Icon name="phone" size={22} />
        <p>
          <strong>Money may have left your account?</strong> Call <a href="tel:1930">1930</a> now and contact
          your bank through its official app or number. Do the checklist below afterwards.
        </p>
      </section>

      <section className="panel recovery-panel">
        <form
          className="recovery-form"
          onSubmit={(e) => { e.preventDefault(); if (incident) setSubmitted(true); }}
        >
          <label htmlFor="incident">What best describes the issue?</label>
          <div className="recovery-controls">
            <select
              id="incident"
              value={incident}
              onChange={(e) => { setIncident(e.target.value); setSubmitted(false); }}
            >
              <option value="">Select an incident type</option>
              {Object.keys(incidents).map((type) => <option key={type}>{type}</option>)}
            </select>
            <button className="btn btn-primary" disabled={!incident}>Show guidance</button>
          </div>
        </form>

        {submitted && current && (
          <section className="recovery-guidance" aria-live="polite">
            <div className="notice">
              <strong>First steps</strong>
              <p>{current.intro}</p>
            </div>

            <h2>Action checklist</h2>
            <div className="check-list">
              {current.actions.map((action, i) => (
                <label className="check-row" key={action}>
                  <input
                    type="checkbox"
                    checked={state.checks.includes(`recovery-${key}-${i}`)}
                    onChange={() => toggle(i)}
                  />
                  <span>{action}</span>
                </label>
              ))}
            </div>

            <h2>What to keep</h2>
            <p>{current.evidence}</p>

            <h2>Official contacts</h2>
            <ul className="official-links">
              <li><a href="tel:1930"><Icon name="phone" size={16} /> Call 1930 for suspected financial cyber-fraud</a></li>
              <li><a href="https://cybercrime.gov.in/" target="_blank" rel="noreferrer"><Icon name="out" size={16} /> National Cyber Crime Reporting Portal</a></li>
              <li><a href="https://www.npci.org.in/" target="_blank" rel="noreferrer"><Icon name="out" size={16} /> NPCI official site</a></li>
            </ul>

            <button type="button" className="btn btn-secondary" onClick={reset}>Start another incident</button>
          </section>
        )}
      </section>

      <p className="disclaimer">
        Never enter or share your UPI PIN, OTP, banking password or full card details here. Outcomes depend on
        your provider and the authorities, and no recovery is guaranteed.
      </p>

      <NextSteps
        title="Once you are safe"
        items={[
          { to: "/threats", icon: "patterns", title: "Understand what happened", text: "Read how this kind of scam works." },
          { to: "/practice", icon: "practice", title: "Practice the pause", text: "Rehearse the decision that matters." },
          { to: "/safety", icon: "check", title: "Review safety habits", text: "Five habits that prevent most incidents." },
        ]}
      />
    </main>
  );
}
