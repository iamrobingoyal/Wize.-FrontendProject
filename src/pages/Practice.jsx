import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { missions } from "../data/missions";
import { useProgress } from "../state/progress.jsx";
import { missionCompleted } from "../state/progressStore.js";
import PageHeader from "../components/PageHeader";
import NextSteps from "../components/NextSteps";
import JourneyStrip from "../components/JourneyStrip";
import Icon from "../components/Icon";

function MissionList({ completed }) {
  return (
    <main className="container page">
      <JourneyStrip current="practice" />
      <PageHeader
        title="Practice missions"
        lede="Step three: rehearse the pause. Short, realistic money requests. Nothing here moves real money."
      >
        <p className="progress-line">
          <strong>{completed.length}</strong> of {missions.length} completed
        </p>
      </PageHeader>
      <section className="mission-grid">
        {missions.map((mission, index) => {
          const isDone = completed.includes(mission.id);
          return (
            <Link className={`mission-card ${isDone ? "done" : ""}`} to={`/practice/${mission.id}`} key={mission.id}>
              <span className="mission-meta">
                <span className="mission-num">{index + 1}</span>
                <span>{mission.category}</span>
                <span className="tag tag-neutral">{mission.level}</span>
              </span>
              <h2>{mission.title}</h2>
              <p>{mission.situation}</p>
              <span className="mission-cta">
                {isDone ? <><Icon name="check" size={16} /> Completed. Review</> : <>Start mission <Icon name="arrow" size={16} /></>}
              </span>
            </Link>
          );
        })}
      </section>
      <NextSteps
        items={[
          { to: "/threats", icon: "patterns", title: "Study the patterns", text: "Learn what each scam type looks like." },
          { to: "/shield", icon: "shield", title: "Check a real message", text: "Run something you received through the checker." },
          { to: "/dashboard", icon: "progress", title: "See your progress", text: "Review accuracy and completed missions." },
        ]}
      />
    </main>
  );
}

function MissionView() {
  const { scenarioId } = useParams();
  const { state, dispatch } = useProgress();
  const [choice, setChoice] = useState(null);
  const [done, setDone] = useState(false);
  const mission = missions.find((item) => item.id === scenarioId);

  if (!scenarioId) return <MissionList completed={state.completed} />;
  if (!mission) {
    return (
      <main className="container page narrow">
        <PageHeader title="Mission not found" lede="That mission does not exist." back={{ to: "/practice", label: "All missions" }} />
      </main>
    );
  }

  const alreadyCompleted = state.completed.includes(mission.id);
  const answered = choice !== null;
  const finish = () => {
    if (done) return;
    if (!alreadyCompleted) {
      dispatch(missionCompleted({
        id: mission.id,
        title: mission.title,
        correct: choice === mission.correct ? 1 : 0,
        total: 1
      }));
    }
    setDone(true);
  };

  const index = missions.findIndex((item) => item.id === mission.id);
  const nextMission = missions[index + 1];
  const correct = choice === mission.correct;

  return (
    <main className="container page narrow">
      <JourneyStrip current="practice" />
      <PageHeader title={mission.title} back={{ to: "/practice", label: "All missions" }}>
        <p className="meta-line">
          Mission {index + 1} of {missions.length} <span aria-hidden="true">·</span> {mission.category} <span aria-hidden="true">·</span> {mission.level}
        </p>
      </PageHeader>

      <div className="situation">
        <h2>The situation</h2>
        <p>{mission.situation}</p>
      </div>

      <h2 className="question">What would you do?</h2>
      <div className="choice-list" role="group" aria-label="Choices">
        {mission.choices.map((answer, i) => {
          const state = answered ? (i === mission.correct ? "right" : choice === i ? "wrong" : "") : "";
          return (
            <button
              key={answer}
              className={`choice ${choice === i ? "selected" : ""} ${state}`}
              onClick={() => !answered && setChoice(i)}
              disabled={answered}
            >
              <span className="choice-letter">{String.fromCharCode(65 + i)}</span>
              <span>{answer}</span>
            </button>
          );
        })}
      </div>

      {answered && (
        <section className={`feedback ${correct ? "good" : "caution"}`} aria-live="polite">
          <h2>{correct ? "Good call." : "A useful lesson."}</h2>
          <p>{mission.explanation}</p>
          {alreadyCompleted && <p className="muted">You have already completed this mission, so reviewing it does not change your progress.</p>}
          <dl className="feedback-facts">
            <div><dt>Safer next step</dt><dd>{mission.safe}</dd></div>
            <div><dt>Signs to remember</dt><dd>{mission.signs.join(", ")}</dd></div>
          </dl>
          <div className="btn-row">
            {done ? (
              <>
                {nextMission && <Link className="btn btn-primary" to={`/practice/${nextMission.id}`}>Next mission</Link>}
                <Link className={nextMission ? "btn btn-secondary" : "btn btn-primary"} to="/dashboard">View progress</Link>
              </>
            ) : (
              <button className="btn btn-primary" onClick={finish}>{alreadyCompleted ? "Finish review" : "Finish mission"}</button>
            )}
          </div>
        </section>
      )}
    </main>
  );
}

export default function Practice() {
  const { scenarioId } = useParams();
  return <MissionView key={scenarioId || "list"} />;
}
