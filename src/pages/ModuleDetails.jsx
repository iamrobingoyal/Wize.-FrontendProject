import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ACADEMY_MODULES } from '../data/modules.js';
import { getSimulationById } from '../data/simulations.js';
import { selectLearningState } from '../store/selectors.js';
import { getModuleProgress } from '../utils/progress.js';
import { CheckCircleIcon } from '../components/common/Icons.jsx';

export function ModuleDetails() {
  const { moduleId } = useParams();
  const learningState = useSelector(selectLearningState);

  const moduleObj = ACADEMY_MODULES.find((m) => m.id === moduleId);
  if (!moduleObj) {
    return (
      <section className="page-section">
        <div className="container" style={{ maxWidth: '42rem' }}>
          <div className="surface-card">
            <h1>Module not found</h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              That learning module does not exist or may have moved.
            </p>
            <Link to="/academy" className="btn btn--primary">
              Return to Wize Academy
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const progress = getModuleProgress(moduleObj, learningState.completedLessonIds);
  const simulation = getSimulationById(moduleObj.simulationId);

  return (
    <section className="page-section reveal-section">
      <div className="container" style={{ maxWidth: '54rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <Link to="/academy" className="btn btn--ghost btn--sm">
            ← Back to Academy
          </Link>
        </div>

        <div className="surface-card" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.7rem' }}>
            <span className="pill">Module {moduleObj.order}</span>
            <span className="pill">{moduleObj.category}</span>
            <span className="pill">{moduleObj.estimatedMinutes} min</span>
            {progress.isCompleted && (
              <span className="pill pill--success">
                <CheckCircleIcon size={14} />
                <span>Module Completed</span>
              </span>
            )}
          </div>

          <h1>{moduleObj.title}</h1>
          <p className="section-subtitle">{moduleObj.description}</p>

          <h2 style={{ fontSize: '1.15rem', marginTop: '1.25rem', marginBottom: '0.5rem' }}>
            Learning objectives
          </h2>
          <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', marginBottom: 0 }}>
            {moduleObj.objectives.map((obj, idx) => (
              <li key={idx}>{obj}</li>
            ))}
          </ul>
        </div>

        <div className="surface-card" style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>
            Lessons ({progress.completedLessons} / {progress.totalLessons} completed)
          </h2>
          <div style={{ display: 'grid', gap: '0.85rem' }}>
            {moduleObj.lessons.map((lesson, idx) => {
              const isDone = learningState.completedLessonIds.includes(lesson.id);
              return (
                <div
                  key={lesson.id}
                  style={{
                    padding: '1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    backgroundColor: isDone ? 'var(--bg-success)' : 'var(--bg-surface)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700 }}>
                      Lesson {idx + 1}: {lesson.title}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {lesson.estimatedMinutes} min • {isDone ? 'Completed' : 'Ready to learn'}
                    </div>
                  </div>
                  <Link
                    to={`/academy/${moduleObj.id}/lesson/${lesson.id}`}
                    className="btn btn--primary btn--sm"
                  >
                    {isDone ? 'Review Lesson' : 'Start Lesson'}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid-2">
          <div className="surface-card surface-card--green">
            <h2 style={{ fontSize: '1.2rem', marginBottom: '0.65rem' }}>Safety Summary</h2>
            <ul style={{ paddingLeft: '1.2rem', margin: 0, display: 'grid', gap: '0.4rem' }}>
              {moduleObj.safetySummary.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          {simulation && (
            <div className="surface-card surface-card--blue">
              <span className="pill" style={{ marginBottom: '0.5rem' }}>Interactive Practice</span>
              <h2 style={{ fontSize: '1.2rem', marginBottom: '0.45rem' }}>{simulation.title}</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                {simulation.subtitle}
              </p>
              <Link
                to={`/academy/${moduleObj.id}/simulation`}
                className="btn btn--primary"
              >
                {learningState.completedSimulations.includes(simulation.id)
                  ? 'Practice Simulation Again'
                  : 'Launch Simulation'}
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ModuleDetails;
