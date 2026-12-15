import { Link, useParams } from "react-router-dom";
import topics from "../data/topics";
import PageHeader from "../components/PageHeader";
import NextSteps from "../components/NextSteps";
import JourneyStrip from "../components/JourneyStrip";
import Icon from "../components/Icon";

export default function TopicDetails() {
  const { topicId } = useParams();
  const index = topics.findIndex((item) => item.id === topicId);
  const topic = topics[index];

  if (!topic) {
    return (
      <main className="container page narrow">
        <PageHeader title="Topic not found" lede="We could not find that lesson." back={{ to: "/learn", label: "All lessons" }} />
      </main>
    );
  }

  const nextTopic = topics[index + 1];

  return (
    <main className="container page narrow">
      <JourneyStrip current="learn" />
      <PageHeader title={topic.title} lede={topic.description} back={{ to: "/learn", label: "All lessons" }}>
        <p className="meta-line">Lesson {topic.number} of {String(topics.length).padStart(2, "0")}</p>
      </PageHeader>

      <section className="lesson-block">
        <h2>What to know</h2>
        <ul className="points">
          {topics[index].points.map((point) => (
            <li key={point}><Icon name="check" size={18} /><span>{point}</span></li>
          ))}
        </ul>
      </section>

      <aside className="example">
        <h2>A simple situation</h2>
        <p>{topic.example}</p>
      </aside>

      <section className="lesson-next">
        {nextTopic ? (
          <Link to={`/learn/${nextTopic.id}`} className="btn btn-primary">
            Next lesson: {nextTopic.title} <Icon name="arrow" size={18} />
          </Link>
        ) : (
          <Link to="/practice" className="btn btn-primary">
            Try a practice mission <Icon name="arrow" size={18} />
          </Link>
        )}
        <Link to="/learn" className="btn btn-secondary">All lessons</Link>
      </section>

      <NextSteps
        items={[
          { to: "/shield", icon: "shield", title: "Check a message", text: "Test something you received." },
          { to: "/practice", icon: "practice", title: "Practice missions", text: "Rehearse the decision." },
        ]}
      />
    </main>
  );
}
