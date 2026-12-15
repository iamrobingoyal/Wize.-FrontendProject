import { useState } from "react";
import { Link } from "react-router-dom";
import { missions } from "../data/missions";
import PageHeader from "../components/PageHeader";
import NextSteps from "../components/NextSteps";
import JourneyStrip from "../components/JourneyStrip";
import Icon from "../components/Icon";

export default function Threats() {
  const categories = ["All patterns", ...new Set(missions.map((m) => m.category))];
  const [filter, setFilter] = useState("All patterns");
  const list = filter === "All patterns" ? missions : missions.filter((m) => m.category === filter);

  return (
    <main className="container page">
      <JourneyStrip current="learn" />
      <PageHeader
        title="Scam patterns"
        lede="The same stories you will meet in practice, laid out as a library. Teaching examples, not live threat alerts."
      />

      <div className="filter-row" role="group" aria-label="Filter patterns">
        {categories.map((c) => (
          <button
            type="button"
            key={c}
            className={c === filter ? "chip active" : "chip"}
            aria-pressed={c === filter}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <section className="threat-grid">
        {list.map((m) => (
          <article className="threat-card" key={m.id}>
            <span className="tag tag-warn">{m.category}</span>
            <h2>{m.title}</h2>
            <p>{m.situation}</p>
            <details>
              <summary>Warning signs</summary>
              <ul>
                {m.signs.map((sign) => <li key={sign}>{sign}</li>)}
              </ul>
              <p className="muted">{m.explanation}</p>
            </details>
            <Link to={`/practice/${m.id}`} className="card-link">
              Practice this pattern <Icon name="arrow" size={16} />
            </Link>
          </article>
        ))}
      </section>

      <NextSteps
        items={[
          { to: "/shield", icon: "shield", title: "Check a message", text: "See if something you received matches a pattern." },
          { to: "/safety", icon: "check", title: "Safety habits", text: "A short checklist to keep in mind." },
          { to: "/recovery", icon: "help", title: "If you have already paid", text: "Get a checklist and official contacts.", tone: "urgent" },
        ]}
      />
    </main>
  );
}
