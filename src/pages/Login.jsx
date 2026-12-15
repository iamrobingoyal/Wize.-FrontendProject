import { useState } from "react";
import { Link, Navigate, useNavigate, useLocation } from "react-router-dom";
import Field from "../components/Field";
import Icon from "../components/Icon";
import { unlocks } from "../data/product";

export default function Login({ user, setUser }) {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/practice";
  if (user) return <Navigate to={from} replace />;

  const validate = () => {
    const tempErrors = {};
    if (!email) tempErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) tempErrors.email = "Please enter a valid email address";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const localPart = email.split("@")[0].replace(/[._-]+/g, " ").trim();
    const name = localPart.replace(/\b\w/g, (letter) => letter.toUpperCase()) || "Learner";
    setUser({ id: `local-${email.trim().toLowerCase()}`, name, email: email.trim().toLowerCase() });
    navigate(from, { replace: true });
  };

  return (
    <main className="container auth-page">
      <div className="auth-split">
        <aside className="auth-story">
          <span className="eyebrow">Your training profile</span>
          <h1>Pick up where the pause lives.</h1>
          <p>
            A local profile unlocks the parts of Wize that remember you: missions, accuracy and habits.
            Checking a message and recovery stay free.
          </p>
          <ul className="gate-unlocks">
            {unlocks.map((item) => (
              <li key={item}><Icon name="check" size={18} />{item}</li>
            ))}
          </ul>
        </aside>
        <section className="auth-card">
          <h2>Log in</h2>
          <p className="lede">Enter the email you used on this browser. This is a local profile, not a secure login.</p>
          <form onSubmit={handleSubmit} noValidate>
            <Field id="email" label="Email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
            <button type="submit" className="btn btn-primary btn-block">Log in and continue</button>
          </form>
          <p className="auth-switch">New to Wize? <Link to="/signup" state={{ from: location.state?.from }}>Create a profile</Link></p>
        </section>
      </div>
    </main>
  );
}
