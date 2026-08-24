import { Link } from "react-router-dom";
import topics from "../data/topics";

export default function Learn() {
  return (
    <main className="learn-page">
      <section className="learn-header">
        <p className="eyebrow">LEARN WITH WIZE</p>
        <h1>Understand the basics<br />of digital payments.</h1>
        <p>Choose a topic and explore it through simple explanations, important points and practical examples.</p>
      </section>

      <section className="topics-section">
        <div className="topics-title-row">
          <h2>Choose a topic</h2>
          <span>{topics.length} topics available</span>
        </div>

        <div className="topics-grid">
          {topics.map((topic) => (
            <Link to={`/learn/${topic.id}`} className="topic-card" key={topic.id}>
              <div className="topic-card-top">
                <span className="topic-number">{topic.number}</span>
                <span className="topic-arrow">→</span>
              </div>
              <h3>{topic.title}</h3>
              <p>{topic.shortDescription}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
