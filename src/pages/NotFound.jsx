import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="container page narrow not-found">
      <h1>We can’t find that page</h1>
      <p className="lede">The address may be mistyped, or the page may have moved. These are good places to start.</p>
      <div className="btn-row">
        <Link to="/" className="btn btn-primary">Go to the home page</Link>
        <Link to="/shield" className="btn btn-secondary">Check a message</Link>
      </div>
    </main>
  );
}
