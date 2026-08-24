import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup({ setUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState("");

  const navigate = useNavigate();

  const validate = () => {
    const tempErrors = {};
    if (!name.trim()) tempErrors.name = "Full name is required";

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

    if (!confirmPassword) {
      tempErrors.confirmPassword = "Please confirm your password";
    } else if (password !== confirmPassword) {
      tempErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAuthError("");

    if (!validate()) return;

    // Load registered users list
    const savedUsers = localStorage.getItem("wize-users");
    const usersList = savedUsers ? JSON.parse(savedUsers) : [];

    // Check if email already exists
    const emailExists = usersList.some(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (emailExists) {
      setAuthError("An account with this email address already exists.");
      return;
    }

    // Create user object
    const newUserId = `user-${Date.now()}`;
    const newUser = {
      id: newUserId,
      name: name.trim(),
      email: email.toLowerCase(),
      password: password
    };

    // Save user to users database
    const updatedUsers = [...usersList, newUser];
    localStorage.setItem("wize-users", JSON.stringify(updatedUsers));

    // Initialize progress database for this new user
    const initialProgress = {
      userId: newUserId,
      assessmentScore: null,
      assessmentAnswers: {},
      modulesCompleted: [],
      checklistState: [],
      simulatorCompleted: false
    };
    localStorage.setItem(`wize-progress-${newUserId}`, JSON.stringify(initialProgress));

    // Save session state
    const sessionUser = {
      id: newUserId,
      name: newUser.name,
      email: newUser.email
    };
    setUser(sessionUser);

    // Redirect to Dashboard
    navigate("/dashboard");
  };

  return (
    <main className="auth-page">
      <article className="auth-card">
        <p className="eyebrow">CREATE ACCOUNT</p>
        <h1 style={{ marginTop: "8px" }}>Get started today.</h1>
        <p className="auth-description">
          Register to access your personalized dashboard, checklist tracker, and payment simulator.
        </p>

        {authError && <div className="auth-error">{authError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="e.g. Robin Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={errors.name ? "error-input" : ""}
            />
            {errors.name && (
              <span style={{ color: "#b91c1c", fontSize: "12px", marginTop: "4px", display: "block" }}>
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-group" style={{ marginTop: "10px" }}>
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
              placeholder="Minimum 6 characters"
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

          <div className="form-group" style={{ marginTop: "10px" }}>
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={errors.confirmPassword ? "error-input" : ""}
            />
            {errors.confirmPassword && (
              <span style={{ color: "#b91c1c", fontSize: "12px", marginTop: "4px", display: "block" }}>
                {errors.confirmPassword}
              </span>
            )}
          </div>

          <button type="submit" className="primary-btn" style={{ width: "100%", marginTop: "12px" }}>
            Sign Up
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Log in here</Link>
        </p>
      </article>
    </main>
  );
}
