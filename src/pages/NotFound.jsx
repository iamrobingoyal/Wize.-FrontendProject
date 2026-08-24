import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="not-found" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "80vh", padding: "40px 24px", textAlign: "center" }}>
      <div className="glass-card" style={{ maxWidth: "500px", padding: "48px 32px", width: "100%" }}>
        <p className="eyebrow" style={{ color: "var(--primary)", fontWeight: "700" }}>404 ERROR</p>
        <h1 style={{ fontSize: "36px", marginTop: "16px", marginBottom: "16px" }}>Lost your way?</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "14px", lineHeight: "1.6", marginBottom: "32px" }}>
          The page you are looking for may have been moved, deleted, or does not exist in our financial platform.
        </p>
        <Link to="/" className="secondary-btn" style={{ background: "var(--primary)", color: "#fff", display: "inline-block", padding: "12px 24px", borderRadius: "12px", fontWeight: "600", transition: "all 0.2s" }}>
          Return Home <span>→</span>
        </Link>
      </div>
    </main>
  );
}
