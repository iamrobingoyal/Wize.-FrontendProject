import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  // Find where the user was redirected from (default to /dashboard)
  const from = location.state?.from?.pathname || "/dashboard";

  const validate = () => {
    const tempErrors = {};
    if (!email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      tempErrors.password = "Password is required";
    } else if (password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAuthError("");

    if (!validate()) return;

    // Load registered users from localStorage
    const savedUsers = localStorage.getItem("wize-users");
    let usersList = savedUsers ? JSON.parse(savedUsers) : [];

    // Setup a default demo user if wize-users doesn't exist
    if (usersList.length === 0) {
      const demoUser = {
        id: "demo-user",
        name: "Demo User",
        email: "demo@wize.com",
        password: "password"
      };
      usersList = [demoUser];
      localStorage.setItem("wize-users", JSON.stringify(usersList));
    }

    // Match credentials
    const foundUser = usersList.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (foundUser) {
      // Exclude password from session details
      const sessionUser = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email
      };
      setUser(sessionUser);
      navigate(from, { replace: true });
    } else {
      setAuthError("Invalid email or password. Please try again.");
    }
  };

  return (
    <main className="auth-page">
      <article className="auth-card">
        <p className="eyebrow">WELCOME BACK</p>
        <h1 style={{ marginTop: "8px" }}>Log in to Wize.</h1>
        <p className="auth-description">
          Access your digital payment sandbox, secure habits checklist, and learning dashboard.
        </p>

        {authError && <div className="auth-error">{authError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="e.g. you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={errors.email ? "error-input" : ""}
            />
            {errors.email && (
              <span style={{ color: "#b91c1c", fontSize: "12px", marginTop: "4px", display: "block" }}>
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-group" style={{ marginTop: "10px" }}>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={errors.password ? "error-input" : ""}
            />
            {errors.password && (
              <span style={{ color: "#b91c1c", fontSize: "12px", marginTop: "4px", display: "block" }}>
                {errors.password}
              </span>
            )}
          </div>

          <button type="submit" className="primary-btn" style={{ width: "100%", marginTop: "12px" }}>
            Log In
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account? <Link to="/signup">Sign up for free</Link>
        </p>
      </article>
    </main>
  );
}
