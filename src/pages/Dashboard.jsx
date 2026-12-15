import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { missions } from "../data/missions";
import { useAuth } from "../context/AuthContext";
import { useProgress } from "../state/progress.jsx";
import { progressReset, selectAccuracy } from "../state/progressStore.js";
import PageHeader from "../components/PageHeader";
import NextSteps from "../components/NextSteps";
import JourneyStrip from "../components/JourneyStrip";
import Icon from "../components/Icon";

export default function Dashboard() {
  const { user } = useAuth();
  const { state, dispatch } = useProgress();
  const accuracy = useSelector(selectAccuracy);
  const answered = state.attempts.reduce((sum, attempt) => sum + attempt.total, 0);
  const correct = state.attempts.reduce((sum, attempt) => sum + attempt.correct, 0);
  const next = missions.find((mission) => !state.completed.includes(mission.id)) || missions[0];
  const allDone = state.completed.length === missions.length;
  const percent = (state.completed.length / missions.length) * 100;
  const achievements = [
    { title: "First mission", earned: state.completed.length >= 1 },
    { title: "Sharp eyes", earned: accuracy !== null && accuracy === 100 && answered >= 3 },
    { title: "Pattern spotter", earned: state.completed.length >= 3 },
    { title: "Mission explorer", earned: allDone },
  ];
  const reset = () => {
    if (window.confirm("Clear this profile’s Wize learning progress?")) dispatch(progressReset());
  };
  const firstName = user?.name?.split(" ")[0];

  return (
    <main className="container page">
      <JourneyStrip current="progress" />
      <PageHeader
        title={firstName ? `Welcome back, ${firstName}` : "Your progress"}
        lede="Step four: see the reflex you are building. This is a practice record on this browser, not a safety score."
      />

      <section className="metric-grid" aria-label="Summary">
        <article className="metric">
          <span>Missions completed</span>
          <strong>{state.completed.length}<small> / {missions.length}</small></strong>
          <div className="progress-track" aria-hidden="true"><span style={{ width: `${percent}%` }} /></div>
        </article>
        <article className="metric">
          <span>Decision accuracy</span>
          <strong>{accuracy === null ? "—" : `${accuracy}%`}</strong>
          <p>{answered ? `${correct} correct of ${answered} answered` : "Complete a mission to start"}</p>
        </article>
        <article className="metric">
          <span>Practice points</span>
          <strong>{state.completed.length * 25}</strong>
          <p>25 for each unique mission</p>
        </article>
      </section>

      <section className="dash-columns">
        <article className="panel">
          <h2>{allDone ? "All missions complete" : "Up next"}</h2>
          <h3>{next.title}</h3>
          <p>{next.situation}</p>
          <Link className="btn btn-primary" to={`/practice/${next.id}`}>
            {allDone ? "Review this mission" : "Start this mission"} <Icon name="arrow" size={18} />
          </Link>
        </article>

        <article className="panel">
          <h2>Mission checklist</h2>
          <ul className="completion-list">
            {missions.map((mission) => {
              const isDone = state.completed.includes(mission.id);
              return (
                <li key={mission.id}>
                  <span className={isDone ? "dot done" : "dot"} aria-hidden="true">{isDone && <Icon name="check" size={12} />}</span>
                  <Link to={`/practice/${mission.id}`}>{mission.title}</Link>
                  <span className="muted">{isDone ? "Complete" : "Not started"}</span>
                </li>
              );
            })}
          </ul>
        </article>
      </section>

      <section className="dash-columns">
        <article className="panel">
          <h2>Milestones</h2>
          <ul className="milestones">
            {achievements.map((item) => (
              <li key={item.title} className={item.earned ? "earned" : ""}>
                <span className="dot" aria-hidden="true">{item.earned && <Icon name="check" size={12} />}</span>
                {item.title}
              </li>
            ))}
          </ul>
        </article>

        <article className="panel">
          <h2>Recent activity</h2>
          {state.activities.length ? (
            <ul className="activity-list">
              {state.activities.map((item, index) => <li key={`${item.at}-${index}`}>{item.text}</li>)}
            </ul>
          ) : (
            <p className="muted">Nothing yet. Start a mission and it will show up here.</p>
          )}
          <button type="button" className="btn btn-quiet" onClick={reset}>Reset progress</button>
        </article>
      </section>

      <p className="disclaimer">
        Points and milestones reflect practice activity, not protection from fraud. Browser storage is not a secure database.
      </p>

      <NextSteps
        items={[
          { to: "/shield", icon: "shield", title: "Check a message", text: "Test something you received." },
          { to: "/threats", icon: "patterns", title: "Explore scam patterns", text: "Fill gaps your missions revealed." },
          { to: "/recovery", icon: "help", title: "Recovery guidance", text: "Know the steps before you need them.", tone: "urgent" },
        ]}
      />
    </main>
  );
}
