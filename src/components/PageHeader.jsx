import { Link } from "react-router-dom";
import Icon from "./Icon";

export default function PageHeader({ title, lede, back, children }) {
  return (
    <header className="page-head">
      {back && (
        <Link to={back.to} className="back-link">
          <Icon name="back" size={16} /> {back.label}
        </Link>
      )}
      <h1>{title}</h1>
      {lede && <p className="lede">{lede}</p>}
      {children}
    </header>
  );
}
