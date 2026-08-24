import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="not-found">
      <div>
        <p className="eyebrow">404 ERROR</p>
        <h1>This page doesn't exist.</h1>
        <p>The page you are looking for may have been moved or does not exist.</p>
        <Link to="/" className="primary-btn">Back to Wize <span>→</span></Link>
      </div>
    </main>
  );
}
