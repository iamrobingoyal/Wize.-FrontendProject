import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import Field from "../components/Field";
import Icon from "../components/Icon";
import { unlocks } from "../data/product";

export default function Signup({ user, setUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const location = useLocation();

  const validate = () => {
    const tempErrors = {};
    if (!name.trim()) tempErrors.name = "Full name is required";
    if (!email) tempErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) tempErrors.email = "Please enter a valid email address";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  if (user) return <Navigate to={location.state?.from?.pathname || "/practice"} replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setUser({ id: `local-${email.trim().toLowerCase()}`, name: name.trim(), email: email.trim().toLowerCase() });
    navigate(location.state?.from?.pathname || "/practice");
  };

  return (
    <main className="container auth-page">
      <div className="auth-split">
        <aside className="auth-story">
          <span className="eyebrow">Free local profile</span>
          <h1>Train the pause. Keep the score.</h1>
          <p>
            Create a profile so practice missions and habits stay on this browser.
            This is not a secure account; anyone using this browser can open your local profile.
          </p>
          <ul className="gate-unlocks">
            {unlocks.map((item) => (
              <li key={item}><Icon name="check" size={18} />{item}</li>
            ))}
          </ul>
        </aside>
        <section className="auth-card">
          <h2>Create your profile</h2>
          <p className="lede">Takes a minute. Then you land in the first mission.</p>
          <form onSubmit={handleSubmit} noValidate>
            <Field id="name" label="Full name" type="text" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
            <Field id="email" label="Email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
            <button type="submit" className="btn btn-primary btn-block">Create profile</button>
          </form>
          <p className="auth-switch">Already have a profile? <Link to="/login" state={{ from: location.state?.from }}>Log in</Link></p>
        </section>
      </div>
    </main>
  );
}
