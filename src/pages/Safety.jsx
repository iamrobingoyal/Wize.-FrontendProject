import { habits } from "../data/habits";
import { useProgress } from "../state/progress.jsx";
import { recoveryCheckToggled } from "../state/progressStore.js";
import PageHeader from "../components/PageHeader";
import NextSteps from "../components/NextSteps";
import JourneyStrip from "../components/JourneyStrip";
import Icon from "../components/Icon";

export default function Safety() {
  const { state, dispatch } = useProgress();
  const completed = habits.filter((habit) => state.checks.includes(`habit-${habit.id}`)).length;

  return (
    <main className="container page narrow">
      <JourneyStrip current="progress" />
      <PageHeader
        title="Safety habits"
        lede="Five habits that stop most payment scams. Ticks stay on your local profile. This is a reminder, not a security score."
      />

      <div className="habit-progress">
        <span>{completed} of {habits.length} habits ticked</span>
        <div className="progress-track" aria-hidden="true"><span style={{ width: `${(completed / habits.length) * 100}%` }} /></div>
      </div>

      <section className="habit-list">
        {habits.map((habit) => {
          const checked = state.checks.includes(`habit-${habit.id}`);
          return (
            <label className={`habit-row ${checked ? "checked" : ""}`} key={habit.id}>
              <input type="checkbox" checked={checked} onChange={() => dispatch(recoveryCheckToggled(`habit-${habit.id}`))} />
              <span className="habit-box" aria-hidden="true">{checked && <Icon name="check" size={14} />}</span>
              <span className="habit-text">
                <strong>{habit.title}</strong>
                <small>{habit.text}</small>
              </span>
            </label>
          );
        })}
      </section>

      <NextSteps
        items={[
          { to: "/shield", icon: "shield", title: "Check a message", text: "Apply the habits to something real." },
          { to: "/practice", icon: "practice", title: "Practice missions", text: "Test the habits under pressure." },
          { to: "/recovery", icon: "help", title: "If something went wrong", text: "Get a checklist and official contacts.", tone: "urgent" },
        ]}
      />
    </main>
  );
}
