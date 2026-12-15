import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Icon from "./Icon";
import { productLoop } from "../data/product";

export default function JourneyStrip({ current }) {
  const { user } = useAuth();

  return (
    <nav className="journey-strip" aria-label="How Wize fits together">
      {productLoop.map((step, index) => {
        const locked = !step.free && !user;
        return (
          <NavLink
            key={step.id}
            to={step.to}
            className={`journey-node ${current === step.id ? "is-current" : ""} ${locked ? "is-locked" : ""}`}
            aria-current={current === step.id ? "step" : undefined}
          >
            <span className="journey-index">{locked ? <Icon name="lock" size={12} /> : step.step}</span>
            <span>{step.title}</span>
            {index < productLoop.length - 1 && <span className="journey-join" aria-hidden="true" />}
          </NavLink>
        );
      })}
    </nav>
  );
}
