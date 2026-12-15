import { Link } from "react-router-dom";
import topics from "../data/topics";
import PageHeader from "../components/PageHeader";
import NextSteps from "../components/NextSteps";
import JourneyStrip from "../components/JourneyStrip";
import Icon from "../components/Icon";

export default function Learn() {
  return (
    <main className="container page">
      <JourneyStrip current="learn" />
      <PageHeader
        title="Learn the basics"
        lede="Step two: understand UPI, wallets, OTPs and QR codes so a scam does not feel like a new language. Then practise the pause."
      />

      <section className="topic-grid">
        {topics.map((topic) => (
          <Link to={`/learn/${topic.id}`} className="topic-card" key={topic.id}>
            <span className="topic-num">{topic.number}</span>
            <h2>{topic.title}</h2>
            <p>{topic.shortDescription}</p>
            <span className="card-link">Read lesson <Icon name="arrow" size={16} /></span>
          </Link>
        ))}
      </section>

      <NextSteps
        title="Put it into practice"
        items={[
          { to: "/practice", icon: "practice", title: "Practice missions", text: "Apply what you learned to realistic situations." },
          { to: "/safety", icon: "check", title: "Safety habits", text: "Five habits to check yourself against." },
        ]}
      />
    </main>
  );
}
