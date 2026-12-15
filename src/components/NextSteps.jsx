import { Link } from "react-router-dom";
import Icon from "./Icon";

export default function NextSteps({ title = "Where to next", items }) {
  return (
    <section className="next-steps" aria-label={title}>
      <h2>{title}</h2>
      <div className="next-grid">
        {items.map((item) => (
          <Link key={item.to} to={item.to} className={`next-card ${item.tone || ""}`}>
            <span className="next-icon"><Icon name={item.icon} size={20} /></span>
            <span className="next-text">
              <strong>{item.title}</strong>
              <small>{item.text}</small>
            </span>
            <Icon name="arrow" size={18} className="next-arrow" />
          </Link>
        ))}
      </div>
    </section>
  );
}
