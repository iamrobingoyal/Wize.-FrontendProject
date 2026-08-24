import { useState } from "react";
import { Link } from "react-router-dom";

export default function Dashboard({ user }) {
  const [progress] = useState(() => {
    if (!user) return null;
    const savedProgress = localStorage.getItem(`wize-progress-${user.id}`);
    if (savedProgress) {
      try {
        return JSON.parse(savedProgress);
      } catch {
        // ignore
      }
    }
    const initialProgress = {
      userId: user.id,
      assessmentScore: null,
      assessmentAnswers: {},
      modulesCompleted: [],
      checklistState: [],
      simulatorCompleted: false
    };
    localStorage.setItem(`wize-progress-${user.id}`, JSON.stringify(initialProgress));
    return initialProgress;
  });


  if (!progress) {
    return (
      <main className="learn-page">
        <div style={{ padding: "80px 0", textAlign: "center" }}>
          <h2>Loading your safety report...</h2>
        </div>
      </main>
    );
  }

  // Calculate safety rating (checklist score)
  // Let's assume there are 5 default habits.
  const totalHabitsCount = 5;
  const checkedHabitsCount = progress.checklistState ? progress.checklistState.length : 0;
  const safetyRating = Math.round((checkedHabitsCount / totalHabitsCount) * 100);

  // Translate assessment score to percentage accuracy
  const quizAccuracy = progress.assessmentScore !== null ? `${progress.assessmentScore}%` : "Not Taken";

  return (
    <main className="learn-page" style={{ paddingTop: "70px", paddingBottom: "100px" }}>
      <section className="learn-header" style={{ marginBottom: "48px" }}>
        <p className="eyebrow">DIGITAL LITERACY REPORT</p>
        <h1 style={{ marginTop: "12px" }}>Welcome back, {user.name}.</h1>
        <p style={{ marginTop: "16px", fontSize: "17px", maxWidth: "600px" }}>
          Here is your digital financial safety progress report. Complete simulated sandbox practices, audit your daily payment habits, and verify your scam-spotting accuracy.
        </p>
      </section>

      {/* Grid of Glass Cards */}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginBottom: "64px" }}>
        
        {/* Simulator Card */}
        <article className="glass-card" style={{ position: "relative", minHeight: "200px" }}>
          <span className="card-badge active" style={{ background: progress.simulatorCompleted ? "var(--blue-soft)" : "var(--surface-soft)", color: progress.simulatorCompleted ? "var(--blue)" : "var(--text-secondary)" }}>
            {progress.simulatorCompleted ? "COMPLETED" : "PENDING"}
          </span>
          <p className="card-label">SANDBOX SIMULATOR</p>
          <h3 className="card-value" style={{ fontSize: "28px" }}>
            {progress.simulatorCompleted ? "Sandbox Verified" : "Practice Required"}
          </h3>
          <p className="card-desc" style={{ marginTop: "12px" }}>
            Simulate a full step-by-step UPI payment flow in a safe sandbox.
          </p>
          <div style={{ marginTop: "20px" }}>
            <Link to="/practice" className="secondary-btn" style={{ fontSize: "13px", fontWeight: "600" }}>
              {progress.simulatorCompleted ? "Practice again →" : "Launch Simulator →"}
            </Link>
          </div>
        </article>

        {/* Scam Spotter Assessment Card */}
        <article className="glass-card" style={{ position: "relative", minHeight: "200px" }}>
          <span className="card-badge risk" style={{ background: progress.assessmentScore !== null ? "var(--blue-soft)" : "var(--teal-soft)", color: progress.assessmentScore !== null ? "var(--blue)" : "var(--teal)" }}>
            {progress.assessmentScore !== null ? "ACCURACY" : "EVALUATION"}
          </span>
          <p className="card-label">SCAM DETECTION QUIZ</p>
          <h3 className="card-value" style={{ fontSize: "28px" }}>
            {quizAccuracy}
          </h3>
          <p className="card-desc" style={{ marginTop: "12px" }}>
            Check your accuracy at spotting phishing links, fake QR codes, and SMS scams.
          </p>
          <div style={{ marginTop: "20px" }}>
            <Link to="/safety" className="secondary-btn" style={{ fontSize: "13px", fontWeight: "600" }}>
              {progress.assessmentScore !== null ? "Review incorrect scenarios →" : "Take Assessment →"}
            </Link>
          </div>
        </article>

        {/* Habits Checklist Card */}
        <article className="glass-card" style={{ position: "relative", minHeight: "200px" }}>
          <span className="card-badge safe" style={{ background: safetyRating > 50 ? "var(--blue-soft)" : "var(--violet-soft)", color: safetyRating > 50 ? "var(--blue)" : "var(--violet)" }}>
            {safetyRating > 50 ? "SECURE" : "ADVISORY"}
          </span>
          <p className="card-label">HABIT SAFETY SCORE</p>
          <h3 className="card-value" style={{ fontSize: "28px" }}>
            {safetyRating}%
          </h3>
          <p className="card-desc" style={{ marginTop: "12px" }}>
            Audit your daily digital security checklist to increase your rating.
          </p>
          <div style={{ marginTop: "20px" }}>
            <Link to="/safety" className="secondary-btn" style={{ fontSize: "13px", fontWeight: "600" }}>
              Audit checklist →
            </Link>
          </div>
        </article>

      </section>

      {/* Suggested next steps */}
      <section style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "20px", padding: "40px 32px" }}>
        <p className="eyebrow">SUGGESTED NEXT STEPS</p>
        <h2 style={{ fontSize: "24px", marginTop: "8px", fontFamily: "var(--font-sans)", fontWeight: "600" }}>Continue building payment awareness.</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px", marginTop: "24px" }}>
          <div>
            <h4 style={{ fontSize: "15px", fontWeight: "600", color: "var(--text)" }}>1. Learn Glossary Terms</h4>
            <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginTop: "8px", lineHeight: "1.5" }}>
              Review the differences between UPI, IMPS, and 2FA settings to prevent scam traps.
            </p>
            <Link to="/learn" style={{ display: "inline-block", marginTop: "12px", color: "var(--primary)", fontSize: "13px", fontWeight: "600" }}>
              Browse Glossary →
            </Link>
          </div>
          <div>
            <h4 style={{ fontSize: "15px", fontWeight: "600", color: "var(--text)" }}>2. Verify UPI Receiver Details</h4>
            <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginTop: "8px", lineHeight: "1.5" }}>
              Run a mock transfer to practice reading safety guidance details inside the simulator.
            </p>
            <Link to="/practice" style={{ display: "inline-block", marginTop: "12px", color: "var(--primary)", fontSize: "13px", fontWeight: "600" }}>
              Practice Simulator →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
