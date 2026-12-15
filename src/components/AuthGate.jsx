import { Link, useLocation } from "react-router-dom";
import Icon from "./Icon";
import { gateMeta, unlocks, productLoop } from "../data/product";

export default function AuthGate() {
  const location = useLocation();
  const path = `/${location.pathname.split("/")[1] || ""}`;
  const copy = gateMeta[path] || {
    title: "This part of Wize needs a profile",
    lede: "Create a free local profile so your training stays on this device.",
  };
  const locked = productLoop.filter((item) => !item.free);

  return (
    <main className="container page gate-page">
      <section className="gate-card">
        <span className="gate-lock" aria-hidden="true">
          <Icon name="lock" size={28} />
        </span>
        <span className="eyebrow">Locked for guests</span>
        <h1>{copy.title}</h1>
        <p className="lede">{copy.lede}</p>

        <ul className="gate-unlocks">
          {unlocks.map((item) => (
            <li key={item}>
              <Icon name="check" size={18} />
              {item}
            </li>
          ))}
        </ul>

        <div className="btn-row">
          <Link to="/signup" state={{ from: location }} className="btn btn-primary">
            Create a free profile <Icon name="arrow" size={18} />
          </Link>
          <Link to="/login" state={{ from: location }} className="btn btn-secondary">
            I already have one
          </Link>
        </div>
        <p className="hero-note">
          <Icon name="lock" size={16} /> No server account. Password is not stored. You can still check messages and open recovery without logging in.
        </p>
      </section>

      <aside className="gate-preview" aria-label="What you unlock">
        {locked.map((item) => (
          <article key={item.id} className="gate-preview-card">
            <span className="tool-icon"><Icon name={item.icon} size={20} /></span>
            <strong>{item.title}</strong>
            <small>{item.text}</small>
          </article>
        ))}
        <Link to="/shield" className="text-link">
          Or check a message for free <Icon name="arrow" size={16} />
        </Link>
      </aside>
    </main>
  );
}
