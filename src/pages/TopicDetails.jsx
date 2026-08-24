import { Link, useParams } from "react-router-dom";
import topics from "../data/topics";

export default function TopicDetails() {
  const { topicId } = useParams();
  const topic = topics.find((item) => item.id === topicId);

  if (!topic) {
    return (
      <main className="topic-details topic-not-found">
        <p className="eyebrow">TOPIC NOT FOUND</p>
        <h1>We couldn't find this topic.</h1>
        <Link to="/learn" className="primary-btn">Back to Learn</Link>
      </main>
    );
  }

  return (
    <main className="topic-details">
      <Link to="/learn" className="back-link">← Back to topics</Link>
      <section className="topic-hero">
        <span className="large-topic-number">{topic.number}</span>
        <p className="eyebrow">DIGITAL PAYMENT FUNDAMENTALS</p>
        <h1>{topic.title}</h1>
        <p>{topic.description}</p>
      </section>

      <section className="topic-info-grid">
        <div className="key-points">
          <p className="eyebrow">KEY POINTS</p>
          <h2>What you should know.</h2>
          <div className="points-list">
            {topic.points.map((point, index) => (
              <div className="point-item" key={point}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="example-card">
          <p className="eyebrow">PRACTICAL EXAMPLE</p>
          <div className="example-icon">✦</div>
          <h3>A simple situation</h3>
          <p>{topic.example}</p>
        </div>
      </section>

      <section className="topic-next">
        <p>Continue exploring Wize</p>
        <Link to="/learn">View all topics →</Link>
      </section>
    </main>
  );
}
